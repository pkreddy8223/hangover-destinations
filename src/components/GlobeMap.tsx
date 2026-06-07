"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import Link from "next/link";
import { packages } from "@/lib/packages";
import { themes } from "@/lib/themes";
import { HugeiconsIcon } from "@hugeicons/react";
import { LocationFavourite01Icon, EarthIcon } from "@hugeicons/core-free-icons";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

// Helper to create pure SVG element from HugeIcons icon data to avoid React unmount warnings
function createIconSVG(iconData: any[], size: number = 18, color: string = "white"): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", size.toString());
  svg.setAttribute("height", size.toString());
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.style.color = color;

  iconData.forEach(([tagName, attrs]) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tagName);
    Object.entries(attrs).forEach(([key, val]) => {
      if (key !== "key") {
        // Convert camelCase React attributes to standard SVG kebab-case attributes
        const attrName = key.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
        el.setAttribute(attrName, val as string);
      }
    });
    svg.appendChild(el);
  });

  return svg;
}

// India center coordinates
const INDIA_CENTER: [number, number] = [78.9629, 22.5937];
const INDIA_ZOOM = 4.2;

interface PopupInfo {
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  price: string;
  heroImage: string;
  x: number;
  y: number;
}

export function GlobeMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const [popup, setPopup] = useState<PopupInfo | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Update popup position on map move
  const updatePopupPosition = useCallback(() => {
    if (!popup || !mapRef.current) return;
    const pkg = packages.find(p => p.slug === popup.slug);
    if (!pkg) return;
    const point = mapRef.current.project([pkg.coordinates.lng, pkg.coordinates.lat]);
    setPopup(prev => prev ? { ...prev, x: point.x, y: point.y } : null);
  }, [popup]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      projection: "globe",
      center: [30, 15], // Start view — Atlantic
      zoom: 1.5,
      pitch: 20,
      attributionControl: false,
      logoPosition: "bottom-right",
      cooperativeGestures: true,
      dragRotate: false,
      pitchWithRotate: false,
      minZoom: 1.5,
      maxZoom: 9,
    });

    mapRef.current = map;

    // Add atmosphere & fog
    map.on("style.load", () => {
      map.setFog({
        color: "rgb(10, 20, 40)",
        "high-color": "rgb(20, 50, 80)",
        "horizon-blend": 0.08,
        "space-color": "rgb(8, 12, 22)",
        "star-intensity": 0.5,
      });
    });

    // Helper to hide markers that rotate to the back side of the globe
    const updateMarkerVisibility = () => {
      const center = map.getCenter();
      const rad = Math.PI / 180;
      const lat1 = center.lat * rad;
      const lng1 = center.lng * rad;

      packages.filter((p) => p.active).forEach((pkg, index) => {
        const marker = markersRef.current[index];
        if (!marker) return;

        const lat2 = pkg.coordinates.lat * rad;
        const lng2 = pkg.coordinates.lng * rad;

        // Calculate angular distance cosine (dot product of unit vectors)
        const cosDiff = Math.sin(lat1) * Math.sin(lat2) + 
                        Math.cos(lat1) * Math.cos(lat2) * Math.cos(lng2 - lng1);

        const el = marker.getElement();
        // If marker is on the back side of the globe, hide it
        if (cosDiff < 0.1) {
          el.style.display = "none";
        } else {
          el.style.display = "";
        }
      });
    };

    // Smooth scroll zoom logic
    let targetZoom = map.getZoom();
    const minZoom = 1.5;
    const maxZoom = 9.0;

    const handleWheel = (e: WheelEvent) => {
      // Intercept wheel events when zoom modifier keys (Ctrl/Cmd) are pressed
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        e.stopImmediatePropagation();

        const currentZoom = map.getZoom();
        // Reset targetZoom to current zoom if they diverge too much
        if (Math.abs(targetZoom - currentZoom) > 1.2) {
          targetZoom = currentZoom;
        }

        // Adjust sensitivity factor (smaller = slower/smoother)
        const zoomDelta = -e.deltaY * 0.0015;
        targetZoom = Math.max(minZoom, Math.min(maxZoom, targetZoom + zoomDelta));

        map.easeTo({
          zoom: targetZoom,
          duration: 250,
          easing: (t) => t * (2 - t), // Quadratic ease-out
          essential: true,
        });
      }
    };

    const container = map.getCanvasContainer();

    map.on("load", () => {
      setMapLoaded(true);

      // Disable rotation gestures on mobile/touch while keeping pinch zoom
      map.touchZoomRotate.disableRotation();

      // Attach our smooth zoom wheel event listener to container in capture phase
      if (container) {
        container.addEventListener("wheel", handleWheel, { capture: true, passive: false });
      }

      // Fly to India after a brief moment
      setTimeout(() => {
        map.flyTo({
          center: INDIA_CENTER,
          zoom: INDIA_ZOOM,
          pitch: 30,
          bearing: 0,
          duration: 3000,
          essential: true,
          curve: 1.5,
        });
      }, 800);

      // Add markers after fly animation
      setTimeout(() => {
        addMarkers(map);
        updateMarkerVisibility();
      }, 4000);
    });

    map.on("move", () => {
      // Update popup position during map movement
      if (popup) {
        updatePopupPosition();
      }
      updateMarkerVisibility();
    });

    return () => {
      if (container) {
        container.removeEventListener("wheel", handleWheel, { capture: true });
      }
      markersRef.current.forEach((m) => m.remove());

      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update popup position when map moves
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !popup) return;

    const handleMove = () => {
      const pkg = packages.find(p => p.slug === popup.slug);
      if (!pkg) return;
      const point = map.project([pkg.coordinates.lng, pkg.coordinates.lat]);
      setPopup(prev => prev ? { ...prev, x: point.x, y: point.y } : null);
    };

    map.on("move", handleMove);
    return () => { map.off("move", handleMove); };
  }, [popup]);

  const addMarkers = (map: mapboxgl.Map) => {
    const activePackages = packages.filter((p) => p.active);

    activePackages.forEach((pkg) => {
      const primaryCategory = pkg.categories[0] || "global";
      const themeColor = themes[primaryCategory]?.accent || "#FAC775";

      // Create custom marker element
      const el = document.createElement("div");
      el.className = "globe-marker";
      el.style.setProperty("--marker-glow", themeColor);

      el.innerHTML = `
        <div class="globe-marker-ping"></div>
        <div class="globe-marker-icon-wrapper"></div>
        <div class="globe-marker-tooltip">${pkg.title}</div>
      `;

      const wrapper = el.querySelector(".globe-marker-icon-wrapper");
      if (wrapper) {
        const svgElement = createIconSVG(LocationFavourite01Icon as any, 18, "white");
        wrapper.appendChild(svgElement);
      }

      const marker = new mapboxgl.Marker({
        element: el,
        anchor: "center",
      })
        .setLngLat([pkg.coordinates.lng, pkg.coordinates.lat])
        .addTo(map);

      // Click handler — show React popup
      el.addEventListener("click", (e) => {
        e.stopPropagation();

        // Fly to the marker
        map.flyTo({
          center: [pkg.coordinates.lng, pkg.coordinates.lat],
          zoom: Math.max(map.getZoom(), 5.5),
          duration: 1200,
          essential: true,
        });

        // Get screen position for popup
        const point = map.project([pkg.coordinates.lng, pkg.coordinates.lat]);
        setPopup({
          slug: pkg.slug,
          title: pkg.title,
          subtitle: pkg.subtitle,
          duration: pkg.duration,
          price: pkg.price,
          heroImage: pkg.heroImage,
          x: point.x,
          y: point.y,
        });
      });

      markersRef.current.push(marker);
    });
  };

  const closePopup = () => {
    setPopup(null);
  };

  return (
    <div className="globe-map-wrapper">
      {/* Loading state */}
      {!mapLoaded && (
        <div className="globe-loading">
          <div className="globe-loading-spinner" />
          <span>Loading Globe…</span>
        </div>
      )}

      {/* Map container */}
      <div ref={mapContainerRef} className="globe-map-container" />

      {/* Top label */}
      <div className="globe-label-top">
        <span className="globe-label-icon flex items-center justify-center">
          <HugeiconsIcon icon={EarthIcon} size={14} />
        </span>
        <span>Explore Our Destinations</span>
      </div>

      {/* Bottom hint */}
      <div className="globe-hint-bottom">
        Click pins to explore • Scroll to zoom
      </div>

      {/* React popup card */}
      {popup && (
        <div
          className="globe-popup-card"
          style={{
            left: `${popup.x}px`,
            top: `${popup.y}px`,
          }}
        >
          <button
            onClick={closePopup}
            className="globe-popup-close"
            aria-label="Close popup"
          >
            ✕
          </button>
          <div className="globe-popup-image">
            <img src={popup.heroImage} alt={popup.title} />
          </div>
          <div className="globe-popup-content">
            <h4 className="globe-popup-title">{popup.title}</h4>
            <p className="globe-popup-subtitle">{popup.subtitle}</p>
            <div className="globe-popup-meta">
              <span className="globe-popup-duration">{popup.duration}</span>
              <span className="globe-popup-price">{popup.price}</span>
            </div>
            <Link
              href={`/packages/${popup.slug}`}
              className="globe-popup-cta"
              onClick={closePopup}
            >
              Explore →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

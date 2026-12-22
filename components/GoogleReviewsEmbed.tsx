"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site";

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

type MapsWindow = Window & {
  google?: { maps?: { importLibrary?: (name: string) => Promise<unknown> } };
  gm_authFailure?: () => void;
  __lbsoyMapsReady?: () => void;
};

let mapsLoader: Promise<void> | null = null;

/** Loads the Maps JavaScript API once per page, however many embeds ask for it. */
function loadMaps(): Promise<void> {
  mapsLoader ??= new Promise((resolve, reject) => {
    const w = window as MapsWindow;
    w.__lbsoyMapsReady = resolve;
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&loading=async&libraries=places&callback=__lbsoyMapsReady`;
    script.async = true;
    script.onerror = () => reject(new Error("Google Maps failed to load"));
    document.head.appendChild(script);
  });
  return mapsLoader;
}

/**
 * Live Google reviews, drawn by Google's own Place Details element (Places UI
 * Kit), so names, stars, dates and attribution always match the listing.
 * Renders nothing without NEXT_PUBLIC_GOOGLE_MAPS_API_KEY or if Google refuses
 * the request; the parent still shows the link to the reviews.
 */
export default function GoogleReviewsEmbed() {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(!apiKey);

  useEffect(() => {
    const el = host.current;
    if (failed || !el) return;
    let cancelled = false;
    const fail = () => { if (!cancelled) setFailed(true); };

    const mount = async () => {
      try {
        (window as MapsWindow).gm_authFailure = fail;
        await loadMaps();
        await (window as MapsWindow).google?.maps?.importLibrary?.("places");
        if (cancelled) return;
        const details = document.createElement("gmp-place-details");
        const request = document.createElement("gmp-place-details-place-request");
        request.setAttribute("place", siteConfig.google.placeId);
        details.append(
          request,
          document.createElement("gmp-place-rating"),
          document.createElement("gmp-place-reviews"),
          document.createElement("gmp-place-attribution"),
        );
        details.addEventListener("gmp-error", fail);
        el.replaceChildren(details);
      } catch {
        fail();
      }
    };

    // Only call Google once the visitor scrolls near the section.
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      void mount();
    }, { rootMargin: "400px" });
    observer.observe(el);

    return () => { cancelled = true; observer.disconnect(); };
  }, [failed]);

  if (failed) return null;
  return <div ref={host} className="google-reviews" />;
}

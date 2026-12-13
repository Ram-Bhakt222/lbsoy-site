"use client";

import { useEffect, useState } from "react";

/** "Back to contents" button for long guides. Appears once the reader has scrolled down. */
export default function TocFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <a href="#contents" className="toc-fab">
      ↑ Contents
    </a>
  );
}

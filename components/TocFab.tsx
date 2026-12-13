"use client";

import { useEffect, useState } from "react";

/** "Back to contents" button for long guides. Appears once the reader has scrolled down. */
export default function TocFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    // Show after the reader scrolls down, but not over the footer at the very bottom.
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 900;
      setShow(window.scrollY > 900 && !nearBottom);
    };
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

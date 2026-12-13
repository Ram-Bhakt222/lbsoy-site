"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <nav className="nav" aria-label="Main" onKeyDown={e => {
      if (open && e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="nav-inner">
        <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>
          <img src="/images/lbsoy-logo-160.png" alt="" width={44} height={44} />
          <span className="nav-logo-text">
            Long Beach <span>School of Yoga</span>
          </span>
        </Link>
        <button ref={toggle} className="mobile-menu" type="button"
          aria-controls="main-links" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <div id="main-links" className="nav-links" data-open={open}>
          {siteConfig.nav.map(item => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
          ))}
          <Link href="/contact" className="nav-cta" onClick={() => setOpen(false)}>Contact</Link>
        </div>
      </div>
    </nav>
  );
}

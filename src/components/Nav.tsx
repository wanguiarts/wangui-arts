"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";

export function Nav() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap nav-in">
        <Link href="/" className="nav-brand" onClick={close}>
          {site.name}
          <span className="nav-brand-sub">Fine Arts Artivist</span>
        </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span className={`hamburger${open ? " open" : ""}`} />
        </button>
        <div className={`nav-links${open ? " show" : ""}`}>
          <Link href="/about" onClick={close}>About</Link>
          <Link href="/#methods" onClick={close}>Methods</Link>
          <Link href="/#exhibitions" onClick={close}>Exhibitions</Link>
          <Link href="/#pricing" onClick={close}>Pricing</Link>
          <Link href="/work/sculpture" onClick={close}>Sculpture</Link>
          <Link href="/work/photography" onClick={close}>Photography</Link>
          <Link href="/early-works" onClick={close}>Early Works</Link>
          <Link href="#contact" className="nav-cta" onClick={close}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

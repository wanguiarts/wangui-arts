"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Artwork } from "@/data/types";

export function Gallery({ items }: { items: Artwork[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Artwork | null>(null);

  const open = (a: Artwork) => {
    setActive(a);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <div className="gallery">
        {items.map((a) => (
          <button key={a.src} type="button" className="shot" onClick={() => open(a)} aria-label={`View larger: ${a.alt}`}>
            <Image src={a.src} alt={a.alt} width={a.width} height={a.height} sizes="(max-width: 640px) 100vw, 300px" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Enlarged artwork"
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        onClose={() => setActive(null)}
      >
        {active && (
          <>
            <Image src={active.src} alt={active.alt} width={active.width} height={active.height} sizes="90vw" />
            <p className="lightbox-caption">{active.alt}</p>
          </>
        )}
        <button type="button" className="lightbox-close" onClick={close}>
          Close
        </button>
      </dialog>
    </>
  );
}

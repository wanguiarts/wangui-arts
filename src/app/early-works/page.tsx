import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { earlyWorks } from "@/data/works";

export const metadata: Metadata = {
  title: "Early Works 2000–2006",
  description: "Artwork, sculpture, photography and digital work made between 2000 and 2006.",
};

export default function EarlyWorksPage() {
  return (
    <>
      <section className="banded band-right" style={{ background: "var(--cream-2)", color: "var(--ink)" }}>
        <div className="edge-band right p-adire" aria-hidden="true" />
        <div className="wrap page-head">
          <Link className="back" href="/">
            ← Home
          </Link>
          <div className="swatch p-kente" aria-hidden="true" />
          <h1 style={{ fontSize: "clamp(2rem, min(4vw, 6.5vh), 3.25rem)", color: "var(--clay)" }}>
            Early Works 2000–2006
          </h1>
          <p className="lead">
            Where the practice began: artwork, sculpture, photography and digital work made between 2000
            and 2006.
          </p>
          <p className="kicker" style={{ fontSize: "0.85rem" }}>
            {earlyWorks.length ? `${earlyWorks.length} works` : "Images coming soon"}
          </p>
        </div>
      </section>

      <div className="kente" aria-hidden="true" />

      {earlyWorks.length > 0 && (
        <div className="wrap">
          <Gallery items={earlyWorks} />
        </div>
      )}
    </>
  );
}

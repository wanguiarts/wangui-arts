import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { installationStatement, methods } from "@/data/site";
import { works } from "@/data/works";

type Props = { params: Promise<{ method: string }> };

export function generateStaticParams() {
  return methods.map((m) => ({ method: m.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { method } = await params;
  const m = methods.find((x) => x.id === method);
  return m ? { title: m.title, description: m.description } : {};
}

export default async function MethodPage({ params }: Props) {
  const { method } = await params;
  const m = methods.find((x) => x.id === method);
  if (!m) notFound();
  const items = works[m.id];
  const s = installationStatement;

  return (
    <>
      <section style={{ background: m.bg, color: m.fg, borderBottom: "6px solid var(--ink)" }}>
        <div className="wrap page-head" style={{ paddingBlock: "120px 96px" }}>
          <Link className="back" href={`/#${m.id}`}>
            ← All methods
          </Link>
          <div className={`swatch p-${m.pattern}`} aria-hidden="true" />
          <h1 style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", color: m.heading }}>{m.title}</h1>
          <p style={{ margin: 0, fontSize: "1.25rem", maxWidth: "52ch" }}>{m.description}</p>
          <p className="kicker" style={{ fontSize: "0.85rem" }}>
            {items.length} works
          </p>
        </div>
      </section>

      {m.id === "installations" && (
        <div className="wrap statement">
          <figure className="statement-video">
            <video controls playsInline preload="metadata" src={s.video} aria-label={`Video of the ${s.title} installation`} />
            <figcaption>Installation video</figcaption>
          </figure>
          <div className="statement-copy prose">
            <h2>{s.title}</h2>
            <p className="shown-at">{s.shownAt}</p>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>
      )}

      <div className="wrap">
        <Gallery items={items} />
      </div>
    </>
  );
}

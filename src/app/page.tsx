import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { bioShort, exhibitions, methods, site } from "@/data/site";
import { works } from "@/data/works";
import { Pricing } from "@/components/Pricing";

export default function Home() {
  const hero = works.uzi[0];
  return (
    <>
      {/* Hero */}
      <header className="hero">
        <div className="hero-pattern p-adire" aria-hidden="true" />
        <div className="wrap hero-in hero-in-light">
          <div className="hero-copy">
            <h1>{site.headline}</h1>
            <p className="hero-tag">{site.tagline}</p>
            <p className="hero-lede">{site.lede}</p>
            <div className="hero-actions">
              <Link className="btn" href="#methods">
                See how it’s made
              </Link>
              <Link className="btn btn-ghost" href="#contact">
                Get in touch
              </Link>
            </div>
          </div>
          <figure className="hero-art">
            <Image className="arch" src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} priority sizes="(max-width: 820px) 90vw, 340px" />
            <figcaption className="hero-caption">Field Marshal Dedan Kimathi</figcaption>
          </figure>
        </div>
        <div className="kente" aria-hidden="true" />
      </header>

      {/* About: one paragraph + read more */}
      <section id="about" className="about-section screen banded band-left" aria-labelledby="about-title">
        <div className="edge-band left p-adire" aria-hidden="true" />
        <div className="wrap about-teaser">
          <Image className="portrait" src="/media/mary-wangui-mayne.jpg" alt="Portrait of Mary Wangui Mayne, smiling, with long braids and her hand resting under her chin" width={757} height={1010} sizes="(max-width: 820px) 90vw, 300px" />
          <div className="about-copy">
            <h2 id="about-title">{site.artist}</h2>
            <p className="role">{site.role}</p>
            <p className="bio-lead">{bioShort}</p>
            <Link className="btn btn-dark" href="/about" style={{ alignSelf: "flex-start" }}>
              Read more about Mary →
            </Link>
          </div>
        </div>
      </section>

      {/* Methods intro */}
      <section id="methods" className="methods-intro screen divider banded band-right" aria-labelledby="methods-title">
        <div className="edge-band right p-adire" aria-hidden="true" />
        <div className="wrap-narrow" style={{ paddingInline: 0 }}>
          <div className="methods-intro-card">
            <h2 id="methods-title">The ways I make</h2>
            <p className="lead">
              Every piece starts with a method. Here are the techniques I use, what they feel like in the hand, and the work they have produced.
            </p>
            <nav className="chips" aria-label="Methods">
              {methods.map((m) => (
                <a key={m.id} href={`#${m.id}`}>
                  {m.title}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* One tall colour field per method */}
      {methods.map((m, i) => {
        const list = works[m.id];
        const featured = m.featured.map((n) => list[n]).filter(Boolean);
        return (
          <section
            key={m.id}
            id={m.id}
            className={`method screen divider banded ${i % 2 ? "reverse band-left" : "band-right"}`}
            style={{ background: m.bg, color: m.fg }}
            aria-labelledby={`${m.id}-title`}
          >
            <div className={`edge-band ${i % 2 ? "left" : "right"} p-adire`} aria-hidden="true" />
            <div className="wrap method-in">
              <div className="method-copy">
                <div className={`swatch p-${m.pattern}`} aria-hidden="true" />
                <h3 id={`${m.id}-title`} style={{ color: m.heading }}>
                  {m.title}
                </h3>
                <p>{m.description}</p>
                {m.shownAt && <p className="shown-at">{m.shownAt}</p>}
                <Link className="btn btn-dark" href={`/work/${m.id}`} style={{ alignSelf: "flex-start" }}>
                  See all {list.length} works →
                </Link>
              </div>
              <div className="method-grid">
                {featured.map((a) => (
                  <figure className="frame" key={a.src}>
                    <Image src={a.src} alt={a.alt} fill sizes="(max-width: 820px) 45vw, 260px" style={{ objectFit: "contain", padding: 10 }} />
                  </figure>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Exhibitions */}
      <section id="exhibitions" className="exhibitions screen divider banded band-right" aria-labelledby="ex-title">
        <div className="edge-band right p-adire" aria-hidden="true" />
        <div className="wrap exhibitions-in">
          <h2 id="ex-title">Exhibitions</h2>
          <ol className="ex-list" style={{ ["--rows" as string]: Math.ceil(exhibitions.length / 2) } as CSSProperties}>
            {exhibitions.map((e) => (
              <li className="ex-item" key={`${e.title}-${e.dates}`}>
                <span className={`ex-status${e.status === "Past" ? "" : " live"}`}>{e.status}</span>
                <span className="ex-main">
                  <span className="ex-title">{e.title}</span>
                  <span className="ex-venue">{e.venue}</span>
                </span>
                <span className="ex-dates">{e.dates}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* More work */}
      <section className="more divider banded band-left" aria-labelledby="more-title">
        <div className="edge-band left p-adire" aria-hidden="true" />
        <div className="wrap-narrow">
          <div className="more-card">
            <h2 id="more-title">More work</h2>
            <p>2000 to 2006 artwork, sculpture, commissions, photography and digital work.</p>
            <span className="btn btn-dark" style={{ opacity: 0.5, cursor: "default" }}>
              Coming soon
            </span>
          </div>
        </div>
      </section>

      <Pricing />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { bioFull, disciplines, site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.artist}, ${site.role}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="about-page-section screen banded band-right">
      <div className="edge-band right p-adire" aria-hidden="true" />
      <div className="wrap about-page">
        <div className="about-side">
          <Link className="back" href="/">
            ← Home
          </Link>
          <h1 className="page-title">{site.artist}</h1>
          <p className="role">{site.role}</p>
          <Image className="portrait" src="/media/mary-wangui-mayne.jpg" alt="Portrait of Mary Wangui Mayne, smiling, with long braids and her hand resting under her chin" width={757} height={1010} sizes="(max-width: 820px) 90vw, 320px" priority />
        </div>
        <div className="prose">
          {bioFull.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <h2>Disciplines</h2>
          <ul className="tags">
            {disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

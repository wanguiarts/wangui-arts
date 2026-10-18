import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { bioFull, disciplines, site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.artist}, ${site.role}.`,
};

export default function AboutPage() {
  return (
    <>
      <div className="wrap page-head">
        <Link className="back" href="/">
          ← Home
        </Link>
        <h1 className="page-title">{site.artist}</h1>
        <p className="role">{site.role}</p>
      </div>
      <div className="wrap about-page">
        <Image className="portrait" src="/media/mary-wangui-mayne.jpg" alt="Portrait of Mary Wangui Mayne, smiling, with long braids and her hand resting under her chin" width={757} height={1010} sizes="(max-width: 820px) 90vw, 360px" priority />
        <div className="prose" style={{ flex: "1 1 480px", minWidth: 0 }}>
          {bioFull.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <h2 style={{ fontSize: "1.6rem", color: "var(--red)", margin: "2.5rem 0 1rem" }}>Disciplines</h2>
          <ul className="tags">
            {disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

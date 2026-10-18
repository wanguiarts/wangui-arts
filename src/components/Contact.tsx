import { site } from "@/data/site";

export function Contact() {
  const c = site.contact;
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="kente" aria-hidden="true" />
      <div className="wrap-narrow contact-in">
        <h2 id="contact-title">Let’s talk about art</h2>
        <p>Interested in a piece, a commission or a collaboration? Get in touch and I will reply as soon as I can.</p>
        <a className="btn" href={`mailto:${c.email}`}>
          Email me
        </a>
        <ul className="contact-list">
          <li>
            Tel: <a href={c.phoneHref}>{c.phone}</a>
          </li>
          <li>
            Email: <a href={`mailto:${c.email}`}>{c.email}</a>
          </li>
          <li>
            Instagram:{" "}
            <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer">
              {c.instagram}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

import { site } from "@/data/site";

export function Contact() {
  const c = site.contact;
  return (
    <section className="contact divider banded band-right" id="contact" aria-labelledby="contact-title">
      <div className="edge-band right p-adire" aria-hidden="true" />
      <div className="wrap-narrow contact-in">
        <h2 id="contact-title">Let’s Talk About Art</h2>
        <p className="contact-lead">
          Interested in a piece, a commission or a collaboration? Get in touch and I will reply as soon as I can.
        </p>
        <p className="contact-detail">
          For enquiries about a particular piece, please include the artwork title or image, your preferred size and
          whether you would like a paper or canvas print, or a made-to-order Uzi artwork. I will be happy to confirm
          availability and provide a personalised price quotation.
        </p>
        <a className="btn btn-dark" href={`mailto:${c.email}`}>
          Email me
        </a>
        <ul className="contact-list">
          <li>
            Tel: <a href={c.phoneHref}>{c.phone}</a>
          </li>
          <li>
            Instagram:{" "}
            <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer">
              {c.instagram}
            </a>
          </li>
          <li>
            <a
              className="contact-icon-link"
              href={c.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.linkedin} on LinkedIn`}
            >
              <svg
                className="contact-icon"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="currentColor"
                  d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
                />
              </svg>
              {c.linkedin}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

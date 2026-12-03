export function Pricing() {
  return (
    <section id="pricing" className="pricing screen divider banded band-right" aria-labelledby="pricing-title">
      <div className="edge-band right p-adire" aria-hidden="true" />
      <div className="wrap pricing-in">
        <header className="pricing-head">
          <h2 id="pricing-title">Artwork, Prints &amp; Pricing</h2>
          <p className="pricing-lead">
            At WanguiArts, every artwork is valued individually, reflecting its originality, creative process,
            materials, technique and dimensions.
          </p>
        </header>

        {/* Row 1: three cards of similar length */}
        <div className="pricing-row pricing-row-3">
          <article className="pricing-card">
            <p className="pricing-kicker">Original Artwork</p>
            <h3>Uzi Art – One-of-a-Kind Originals</h3>
            <p>
              Uzi artworks are individually created, original pieces. Each is unique and made as a one-off artwork.
              When you purchase an Uzi piece, you receive the original artwork itself, not a reproduction. Due to the
              distinctive technique, time, craftsmanship and materials involved, each piece is individually priced.
            </p>
          </article>
          <article className="pricing-card">
            <p className="pricing-kicker">Original Artwork</p>
            <h3>Original Monoprints</h3>
            <p>
              Monoprints are also one-of-a-kind artworks. Each print is created through an individual printing process,
              meaning that no two impressions are exactly alike. Although the original monoprint is unique, selected
              designs may also be available as reproductions.
            </p>
          </article>
          <article className="pricing-card">
            <p className="pricing-kicker">Prints</p>
            <h3>Fine Art Prints</h3>
            <p>
              Selected artworks are available as high-quality reproductions, giving you the opportunity to enjoy and
              collect the work at different price points. Prints are available on:
            </p>
            <ul className="pricing-options">
              <li>
                <strong>Fine art paper</strong> – for a traditional print finish, suitable for framing.
              </li>
              <li>
                <strong>Canvas</strong> – for a textured, gallery-style finish, suitable for display with or without a
                frame.
              </li>
            </ul>
          </article>
        </div>

        {/* Row 2: two equal cards */}
        <div className="pricing-row pricing-row-2">
          <article className="pricing-card">
            <p className="pricing-kicker">Prints</p>
            <h3>Sizes &amp; Print Costs</h3>
            <p>
              Prints can be ordered in a range of sizes, depending on the artwork and image proportions. Pricing is
              determined by the dimensions selected, printing material and any additional finishing or framing
              requirements. A personalised quotation can be provided before an order is confirmed.
            </p>
          </article>
          <article className="pricing-card">
            <p className="pricing-kicker">Original Artwork</p>
            <h3>How Original Artwork Is Priced</h3>
            <p>
              Original artworks are individually priced, with prices informed by an external professional valuation.
              This takes into consideration the artwork’s size, medium, materials, originality, time involved and
              artistic value. As every piece is different, there is no single fixed price for original artwork.
            </p>
          </article>
        </div>

        <p className="pricing-thanks">
          Thank you for supporting independent art and the creative practice behind every piece.
        </p>
      </div>
    </section>
  );
}

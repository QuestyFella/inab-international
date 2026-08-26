const fabricFamilies = [
  {
    name: 'Rigid / Selvedge',
    brief: 'Authentic constructions sourced from specialist mills for premium five-pocket programs.',
    specs: '11–15 oz · Raw to one-wash',
  },
  {
    name: 'Comfort / Stretch',
    brief: 'Commercial stretch qualities selected for movement, recovery, and a convincing denim face.',
    specs: '8–12 oz · Comfort to power stretch',
  },
  {
    name: 'Vintage / Character',
    brief: 'Slub, nep, salt-and-pepper, and cast options matched to the intended wash direction.',
    specs: 'Open textures · Wash-led sourcing',
  },
  {
    name: 'Recycled / Blended',
    brief: 'Recycled and blended qualities sourced against your performance, hand-feel, and price brief.',
    specs: 'Program-specific fiber options',
  },
];

const processSteps = [
  {
    number: '01',
    name: 'Brief',
    copy: 'We define construction, weight, shade, performance, target price, and delivery needs.',
  },
  {
    number: '02',
    name: 'Source',
    copy: 'We identify the right partner mill, present relevant qualities, and coordinate sampling.',
  },
  {
    number: '03',
    name: 'Assure',
    copy: 'Construction, shade, width, finish, and performance are checked against the approved brief.',
  },
  {
    number: '04',
    name: 'Deliver',
    copy: 'We follow production, documentation, logistics, and shipment through to final delivery.',
  },
];

const partnerBenefits = [
  {
    title: 'Access',
    copy: 'A focused network of specialist mills gives you breadth without a fragmented search.',
  },
  {
    title: 'Control',
    copy: 'Sampling, production follow-up, and pre-shipment checks keep the approved brief intact.',
  },
  {
    title: 'Continuity',
    copy: 'One responsive contact carries context from first enquiry through repeat orders.',
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="selvedge-spine" aria-hidden="true">
        <span />
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Inab Denims home">
          <span className="brand-mark">INAB</span>
          <span className="brand-sub">Denims</span>
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#fabrics">Fabrics</a>
          <a href="#process">Sourcing</a>
          <a href="#quality">Quality</a>
          <a href="#studio">Network</a>
        </nav>

        <a className="header-cta" href="#contact">
          Request swatches <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="/images/inab-hero-mill.png"
            alt="A textile specialist inspecting a wide sheet of indigo denim in a modern mill"
            fetchPriority="high"
          />
          <div className="hero-shade" aria-hidden="true" />

          <div className="hero-copy">
            <p className="eyebrow">Inab Denims / Global textile sourcing</p>
            <h1 id="hero-title">
              <span className="hero-line-solid">Premium</span>
              <span className="hero-line-outline">denim.</span>
              <span className="hero-line-outline hero-line-indent">Sourced right.</span>
            </h1>
            <p className="hero-intro">
              An international textile trading partner connecting fashion
              brands, wholesalers, and garment makers with trusted denim mills.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#contact">
                Begin sourcing <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#fabrics">
                Explore fabrics <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hero-spec" aria-label="Fabric capabilities">
            <span>Raw</span>
            <span>Stretch</span>
            <span>Recycled</span>
            <span>Selvedge</span>
          </div>

          <p className="hero-note">
            One accountable partner
            <span>Sampling → Shipment</span>
          </p>
        </section>

        <div className="capability-band" aria-label="Inab capabilities">
          <span>Rigid</span>
          <i aria-hidden="true">✦</i>
          <span>Comfort</span>
          <i aria-hidden="true">✦</i>
          <span>Performance</span>
          <i aria-hidden="true">✦</i>
          <span>Recycled</span>
          <i aria-hidden="true">✦</i>
          <span>Selvedge</span>
        </div>

        <section className="fabric-section section-ecru" id="fabrics">
          <div className="section-kicker">
            <span>The fabric</span>
            <span>Design-led development</span>
          </div>

          <div className="fabric-heading">
            <h2>A curated denim range, selected for your market.</h2>
            <p>
              We source woven and blended denim through trusted partner mills,
              matching construction, shade, hand-feel, performance, price, and
              delivery to the needs of each program.
            </p>
          </div>

          <div className="fabric-grid">
            <figure className="fabric-macro media-frame">
              <img
                src="/images/inab-selvedge-macro.png"
                alt="Macro view of raw selvedge denim with copper stitching"
                loading="lazy"
              />
              <figcaption>
                <span>Partner mill selection</span>
                <span>Quality / character / value</span>
              </figcaption>
            </figure>

            <div className="fabric-families">
              {fabricFamilies.map((family) => (
                <article className="fabric-family" key={family.name}>
                  <h3>{family.name}</h3>
                  <p>{family.brief}</p>
                  <span>{family.specs}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wash-section" aria-labelledby="wash-title">
          <div className="wash-copy">
            <p className="section-label">The wash library</p>
            <h2 id="wash-title">
              One blue.
              <span>Many market directions.</span>
            </h2>
            <p>
              Share a wash reference, target shade, or garment direction. We
              source the right base cloth, coordinate sampling, and follow the
              approved standard through production.
            </p>
            <a className="arrow-link" href="#contact">
              Share a sourcing brief <span aria-hidden="true">↗</span>
            </a>
          </div>

          <figure className="wash-image media-frame">
            <img
              src="/images/inab-wash-library.png"
              alt="A fan of denim swatches ranging from raw indigo to washed ecru"
              loading="lazy"
            />
            <figcaption>
              <span>Raw</span>
              <span>Rinse</span>
              <span>Vintage</span>
              <span>Bleach</span>
            </figcaption>
          </figure>
        </section>

        <section className="process-section" id="process" aria-labelledby="process-title">
          <img
            className="process-image"
            src="/images/inab-rope-dyeing.png"
            alt="Indigo yarn ropes moving through a dyeing line while a specialist checks their tension"
            loading="lazy"
          />
          <div className="process-shade" aria-hidden="true" />

          <div className="process-content">
            <div className="process-heading">
              <p className="section-label">One accountable relationship</p>
              <h2 id="process-title">From brief to shipment.</h2>
              <p>
                Textile sourcing has many moving parts. Inab brings product
                search, mill coordination, quality follow-up, and logistics
                into one clear line of responsibility.
              </p>
            </div>

            <ol className="process-steps">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.name}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="studio-section section-ecru" id="studio">
          <div className="studio-photo-wrap">
            <figure className="studio-photo media-frame">
              <img
                src="/images/inab-design-atelier.png"
                alt="A designer studying the construction of a denim prototype in a quiet atelier"
                loading="lazy"
              />
              <figcaption>
                <span>Development studio</span>
                <span>Brief → Cloth</span>
              </figcaption>
            </figure>
          </div>

          <div className="studio-copy">
            <p className="section-label">Our sourcing network</p>
            <h2>Your brief. The right mill. A clear route to market.</h2>
            <p className="studio-lead">
              We connect buyers with mills chosen for the product—not simply
              the lowest quote. Every option is considered for capability,
              consistency, commercial fit, and delivery.
            </p>

            <dl className="studio-list">
              <div>
                <dt>Product + samples</dt>
                <dd>Translate references and technical needs into relevant fabric options.</dd>
              </div>
              <div>
                <dt>Mill selection</dt>
                <dd>Match each program with a supplier equipped to deliver it consistently.</dd>
              </div>
              <div>
                <dt>Commercial alignment</dt>
                <dd>Balance specification, target price, minimums, and lead time early.</dd>
              </div>
              <div>
                <dt>Shipment coordination</dt>
                <dd>Keep production, documents, and delivery moving on one shared timeline.</dd>
              </div>
            </dl>

            <a className="button button-ink" href="#contact">
              Discuss your sourcing needs <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="quality-section" id="quality" aria-labelledby="quality-title">
          <figure className="quality-image media-frame">
            <img
              src="/images/inab-quality-lab.png"
              alt="A textile engineer inspecting the color and surface of a washed denim panel"
              loading="lazy"
            />
          </figure>

          <div className="quality-copy">
            <p className="section-label">Pre-shipment quality control</p>
            <h2 id="quality-title">Checked before it ships.</h2>
            <p>
              Every order is checked against the approved standard before it
              leaves the mill. Reports are shared clearly, issues are raised
              early, and only conforming fabric is released for shipment.
            </p>
            <ul>
              <li>Construction + weight</li>
              <li>Shade + continuity</li>
              <li>Width + weave</li>
              <li>Finish + performance</li>
            </ul>
          </div>
        </section>

        <section className="impact-section section-ecru" id="impact">
          <div className="impact-heading">
            <p className="section-label">Why source with Inab</p>
            <h2>Global reach. Personal accountability.</h2>
            <p>
              We are more than a fabric supplier. We stay close to the buyer,
              the mill, and the order—building long-term business through
              reliable follow-up and clear communication.
            </p>
          </div>

          <div className="impact-grid">
            {partnerBenefits.map((benefit) => (
              <article key={benefit.title}>
                <span aria-hidden="true" />
                <h3>{benefit.title}</h3>
                <p>{benefit.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-meta">
            <span>Reference samples</span>
            <span>Sourcing enquiries</span>
            <span>Program support</span>
          </div>
          <div className="contact-main">
            <p className="section-label">Start a conversation</p>
            <h2 id="contact-title">
              Send the brief.
              <span>Build a long partnership.</span>
            </h2>
            <p className="contact-intro">
              We’ll share relevant samples, discuss your sourcing requirements,
              and map the clearest route from enquiry to shipment.
            </p>
            <div className="contact-actions">
              <a
                className="button button-copper"
                href="mailto:hello@inabdenims.com?subject=Fabric%20sourcing%20enquiry"
              >
                Request samples <span aria-hidden="true">↗</span>
              </a>
              <a
                className="arrow-link"
                href="mailto:hello@inabdenims.com?subject=Sourcing%20meeting"
              >
                Schedule a meeting <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <span>INAB</span>
          <small>Denims / Global textile sourcing</small>
        </div>
        <div className="footer-links">
          <a href="#fabrics">Fabrics</a>
          <a href="#process">Sourcing</a>
          <a href="#quality">Quality</a>
          <a href="#studio">Network</a>
        </div>
        <div className="footer-contact">
          <a href="mailto:hello@inabdenims.com">hello@inabdenims.com</a>
          <span>© 2026 Inab Denims</span>
        </div>
      </footer>
    </>
  );
}

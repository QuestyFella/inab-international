const fabricFamilies = [
  {
    name: 'Premium Denim',
    brief: 'Rope- and slasher-dyed indigo selected for shade consistency, character, and wash performance.',
    specs: 'Rigid / stretch / slub / recycled',
  },
  {
    name: 'Suiting Fabrics',
    brief: 'Refined wools, blends, and structured woven qualities sourced for drape, depth, and a polished hand.',
    specs: 'Wool / blends / structured weaves',
  },
  {
    name: 'Fine Shirting',
    brief: 'Crisp poplins, soft Oxfords, and yarn-dyed constructions chosen for comfort and lasting clarity.',
    specs: 'Poplin / Oxford / yarn-dyed',
  },
];

const sourcingCountries = [
  'India',
  'Pakistan',
  'China',
  'Vietnam',
  'Bangladesh',
  'Cambodia',
];

const processSteps = [
  {
    number: '01',
    name: 'Develop',
    copy: 'We translate references, specifications, target price, and delivery needs into a clear sourcing brief.',
  },
  {
    number: '02',
    name: 'Select',
    copy: 'We match the program with the right partner mill, present relevant qualities, and coordinate samples.',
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
    title: 'Quality control',
    copy: 'Orders are professionally checked against the approved standard before dispatch.',
  },
  {
    title: 'Price continuity',
    copy: 'Commercial terms are aligned early, with clearer pricing across ongoing programs.',
  },
  {
    title: 'Timely shipments',
    copy: 'Close production follow-up keeps milestones visible and delivery plans moving.',
  },
  {
    title: 'Single contact',
    copy: 'One responsive relationship carries context across mills, samples, orders, and documents.',
  },
  {
    title: 'Buyer protection',
    copy: 'Sourcing channels, customer information, and market relationships are treated confidentially.',
  },
  {
    title: 'End to end',
    copy: 'Development, mill selection, quality follow-up, logistics, and shipment stay under one roof.',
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
            <p className="eyebrow">Canada based / Global textile sourcing</p>
            <h1 id="hero-title">
              <span className="hero-line-solid">Premium</span>
              <span className="hero-line-outline">denim.</span>
              <span className="hero-line-outline hero-line-indent">Sourced right.</span>
            </h1>
            <p className="hero-intro">
              A textile trading and sourcing partner connecting buyers across
              North America, Latin America, and global markets with trusted
              mills in six key sourcing countries.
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
            <span>Denim</span>
            <span>Suiting</span>
            <span>Shirting</span>
          </div>

          <p className="hero-note">
            Six-country mill network
            <span>One point of contact</span>
          </p>
        </section>

        <div className="capability-band" aria-label="Inab sourcing countries">
          {sourcingCountries.map((country) => (
            <span className="country-route" key={country}>
              {country}
              <i aria-hidden="true">✦</i>
            </span>
          ))}
        </div>

        <section className="fabric-section section-ecru" id="fabrics">
          <div className="section-kicker">
            <span>The portfolio</span>
            <span>Denim / Suiting / Shirting</span>
          </div>

          <div className="fabric-heading">
            <h2>A focused textile range, sourced for your market.</h2>
            <p>
              Premium denim, refined suiting, and fine shirting sourced through
              partner mills and vetted at every stage—so what arrives matches
              the quality, commercial, and delivery brief.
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
                <span>Partner mill portfolio</span>
                <span>Quality / commercial fit / delivery</span>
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
                Inab brings product development, mill selection, quality
                assurance, logistics coordination, and shipment execution into
                one clear line of responsibility.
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
                <span>Canada-based trading desk</span>
                <span>Brief → Market</span>
              </figcaption>
            </figure>
          </div>

          <div className="studio-copy">
            <p className="section-label">Our six-country sourcing network</p>
            <h2>Your brief. The right mill. A clear route to market.</h2>
            <p className="studio-lead">
              Our partner network spans six established textile markets. Mills
              are selected for the product, with capability, consistency,
              commercial fit, and delivery considered together.
            </p>

            <div className="network-countries" aria-label="Sourcing countries">
              {sourcingCountries.map((country, index) => (
                <div key={country}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{country}</strong>
                </div>
              ))}
            </div>

            <p className="network-reach">
              <span>Buyer markets</span>
              North America / Latin America / Global programs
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
              Every order follows a documented inspection protocol before it
              leaves the mill. Findings are shared transparently, issues are
              raised early, and only fabric meeting the brief is released.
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
              Direct mill sourcing can fragment responsibility. Inab keeps the
              buyer, the mill, and the order connected through clear follow-up,
              protected relationships, and practical commercial support.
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
            <span>Canada based</span>
            <span>Six sourcing countries</span>
            <span>Sampling to shipment</span>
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
                href="mailto:mazhar@inabdenim.com?subject=Fabric%20sourcing%20enquiry"
              >
                Request samples <span aria-hidden="true">↗</span>
              </a>
              <a
                className="arrow-link"
                href="mailto:mazhar@inabdenim.com?subject=Sourcing%20meeting"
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
          <small>Denim / Suiting / Shirting sourcing</small>
        </div>
        <div className="footer-links">
          <a href="#fabrics">Fabrics</a>
          <a href="#process">Sourcing</a>
          <a href="#quality">Quality</a>
          <a href="#studio">Network</a>
        </div>
        <div className="footer-contact">
          <a href="mailto:mazhar@inabdenim.com">mazhar@inabdenim.com</a>
          <span>© 2026 Inab Denims</span>
        </div>
      </footer>
    </>
  );
}

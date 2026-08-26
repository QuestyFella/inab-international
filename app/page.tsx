const fabricFamilies = [
  {
    name: 'Rigid / Selvedge',
    brief: 'Focused twill, compact hand, and a deep base built to reveal its own history.',
    specs: '11–15 oz · Raw to one-wash',
  },
  {
    name: 'Comfort / Stretch',
    brief: 'Easy movement with clean recovery and the surface character of authentic denim.',
    specs: '8–12 oz · Comfort to power stretch',
  },
  {
    name: 'Vintage / Character',
    brief: 'Slub, nep, salt-and-pepper, and cast developed around the wash destination.',
    specs: 'Open textures · Wash-led design',
  },
  {
    name: 'Recycled / Blended',
    brief: 'Reclaimed fibers balanced for strength, hand-feel, and a credible denim face.',
    specs: 'Custom fiber strategies',
  },
];

const processSteps = [
  {
    number: '01',
    name: 'Fiber',
    copy: 'We start with the hand, strength, and wear story the finished garment needs.',
  },
  {
    number: '02',
    name: 'Indigo',
    copy: 'Shade, cast, and penetration are tuned for the wash direction—not chosen in isolation.',
  },
  {
    number: '03',
    name: 'Weave',
    copy: 'Construction, tension, and yarn character give the cloth its movement and face.',
  },
  {
    number: '04',
    name: 'Finish',
    copy: 'The last mill touch sets the hand-feel, stability, and performance your maker receives.',
  },
];

const impactLenses = [
  {
    title: 'Water',
    copy: 'Set the wash destination early, then develop shade and finish around a leaner process.',
  },
  {
    title: 'Fiber',
    copy: 'Choose recycled and preferred inputs where they improve the whole fabric—not only the label.',
  },
  {
    title: 'Wear',
    copy: 'Build for recovery, color evolution, and a life beyond the first season.',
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
          <a href="#process">Process</a>
          <a href="#impact">Impact</a>
          <a href="#studio">Studio</a>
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
            <p className="eyebrow">Inab Denims / International textile partner</p>
            <h1 id="hero-title">
              <span className="hero-line-solid">Denim is</span>
              <span className="hero-line-outline">only the</span>
              <span className="hero-line-outline hero-line-indent">start.</span>
            </h1>
            <p className="hero-intro">
              From yarn strategy to final hand-feel, we develop denim for
              labels that expect more from blue.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#fabrics">
                Explore the fabric <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="#contact">
                Develop with Inab <span aria-hidden="true">↗</span>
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
            Engineered character
            <span>Fiber → Finish</span>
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
            <h2>Built for the brief, not the shelf.</h2>
            <p>
              Weight is only the beginning. We tune yarn, construction, cast,
              touch, and recovery around the garment you want to make—and the
              way you want it to age.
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
                <span>Raw character</span>
                <span>Visible twill / clean edge</span>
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
              <span>A thousand lives.</span>
            </h2>
            <p>
              We develop the base cloth and wash destination together, so every
              fade, cast, and high-low feels intentional from the first sample.
            </p>
            <a className="arrow-link" href="#contact">
              Build a custom shade <span aria-hidden="true">↗</span>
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
              <p className="section-label">Fiber to finish</p>
              <h2 id="process-title">Indigo, controlled.</h2>
              <p>
                The best denim still needs judgment at every handoff. We keep
                the brief intact from the first fiber choice to the final roll.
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
            <p className="section-label">Built in dialogue</p>
            <h2>Bring us a mood. Leave with a material.</h2>
            <p className="studio-lead">
              Our development team translates silhouette, wash references, and
              performance needs into a denim your makers can work with.
            </p>

            <dl className="studio-list">
              <div>
                <dt>Yarn + construction</dt>
                <dd>Build the face, weight, strength, and drape together.</dd>
              </div>
              <div>
                <dt>Shade + cast</dt>
                <dd>Tune indigo for the garment’s planned wash journey.</dd>
              </div>
              <div>
                <dt>Hand + recovery</dt>
                <dd>Balance comfort with the authentic response of denim.</dd>
              </div>
              <div>
                <dt>Sample + refine</dt>
                <dd>Read the cloth in garment form, then sharpen the result.</dd>
              </div>
            </dl>

            <a className="button button-ink" href="#contact">
              Start a development <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="quality-section" aria-labelledby="quality-title">
          <figure className="quality-image media-frame">
            <img
              src="/images/inab-quality-lab.png"
              alt="A textile engineer inspecting the color and surface of a washed denim panel"
              loading="lazy"
            />
          </figure>

          <div className="quality-copy">
            <p className="section-label">Measured by hand and eye</p>
            <h2 id="quality-title">Consistency without flattening the character.</h2>
            <p>
              Shade, surface, stretch, shrinkage, and hand-feel are checked as
              one system. The result stays dependable without losing the
              irregularities that make denim feel alive.
            </p>
            <ul>
              <li>Shade continuity</li>
              <li>Dimensional stability</li>
              <li>Performance recovery</li>
              <li>Wash response</li>
            </ul>
          </div>
        </section>

        <section className="impact-section section-ecru" id="impact">
          <div className="impact-heading">
            <p className="section-label">Lower-impact by design</p>
            <h2>Less is a material decision.</h2>
            <p>
              Better inputs matter. So does what happens next. We evaluate
              every development across water, fiber, and wear—before the first
              production roll.
            </p>
          </div>

          <div className="impact-grid">
            {impactLenses.map((lens) => (
              <article key={lens.title}>
                <span aria-hidden="true" />
                <h3>{lens.title}</h3>
                <p>{lens.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-meta">
            <span>New developments</span>
            <span>Seasonal programs</span>
            <span>Private label</span>
          </div>
          <div className="contact-main">
            <p className="section-label">Begin with the brief</p>
            <h2 id="contact-title">
              Bring us the garment
              <span>you haven’t made yet.</span>
            </h2>
            <div className="contact-actions">
              <a
                className="button button-copper"
                href="mailto:hello@inabdenims.com?subject=Fabric%20development%20brief"
              >
                Start a fabric brief <span aria-hidden="true">↗</span>
              </a>
              <a
                className="arrow-link"
                href="mailto:hello@inabdenims.com?subject=Swatch%20request"
              >
                Request swatches <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <span>INAB</span>
          <small>Denims / Material development</small>
        </div>
        <div className="footer-links">
          <a href="#fabrics">Fabrics</a>
          <a href="#process">Process</a>
          <a href="#impact">Impact</a>
          <a href="#studio">Studio</a>
        </div>
        <div className="footer-contact">
          <a href="mailto:hello@inabdenims.com">hello@inabdenims.com</a>
          <span>© 2026 Inab Denims</span>
        </div>
      </footer>
    </>
  );
}

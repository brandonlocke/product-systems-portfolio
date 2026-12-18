import Link from "next/link";
import { additionalCase, featuredCases, supportingCases, type CaseStudy } from "./work/cases";
import ProductDemo from "./components/ProductDemo";
import PortfolioNavigation from "./components/PortfolioNavigation";
import EstimateDemo from "./components/EstimateDemo";

function WorkLink({ item }: { item: CaseStudy }) {
  return (
    <Link href={`/work/${item.slug}`}>
      <span className="eyebrow">{item.category}</span>
      <h3>{item.shortTitle} <span aria-hidden="true">↗</span></h3>
      <p>{item.deck}</p>
      <span className={`status status-${item.statusTone}`}>{item.status}</span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <PortfolioNavigation home />
      <main id="main" tabIndex={-1}>
        <header className="hero wrap" id="overview">
          <div className="hero-main">
            <p className="eyebrow">Consumer Product Manager at CarAdvise</p>
            <h1>Hi, I’m <em>Brandon.</em></h1>
            <p className="hero-description">I work on how drivers compare repair estimates, book service and decide whether a membership is worth keeping.</p>
            <div className="hero-actions">
              <a className="primary-link" href="#booking-demo">Try the booking demo <span aria-hidden="true">↓</span></a>
              <a className="read-case" href="#work">See all work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <aside className="hero-context" aria-label="Featured prototype">
            <span className="context-rule" aria-hidden="true" />
            <p className="eyebrow">A pricing question</p>
            <p className="context-role">One shop left the brake check out of its estimate. Should it come up first when you sort by price?</p>
            <a className="read-case" href="#approach">Explore the prototype <span aria-hidden="true">↓</span></a>
          </aside>
        </header>
        <section className="selected-work wrap" id="work" aria-labelledby="work-title">
          <header className="section-heading">
            <h2 id="work-title">Selected work</h2>
            <p>Growth, experimentation and retention</p>
          </header>
          <div className="project-list">
            {featuredCases.map((item, index) => (
              <article className={`project project-${item.slug}`} key={item.slug}>
                <div className="project-copy">
                  <div className="project-kicker">
                    <span className="project-index mono" aria-hidden="true">0{index + 1}</span>
                    <span>{item.category}</span>
                    <span className={`status status-${item.statusTone}`}>{item.status}</span>
                  </div>
                  <h3><Link className="project-link" href={`/work/${item.slug}`}>{item.shortTitle}<span className="project-arrow" aria-hidden="true">↗</span></Link></h3>
                  <p>{item.deck}</p>
                  <div className="project-proof">
                    <strong>{item.proofValue}</strong>
                    <div><span>{item.proofLabel}</span><small>{item.proofContext}</small></div>
                  </div>
                  <Link className="read-case" href={`/work/${item.slug}`}>Read the {item.navTitle.toLowerCase()} case <span aria-hidden="true">→</span></Link>
                </div>
                <div className="project-cover" id={item.slug === "booking-journey" ? "booking-demo" : undefined}>
                  <ProductDemo slug={item.slug} compact />
                </div>
              </article>
            ))}
          </div>
          <div className="supporting-work">
            <WorkLink item={additionalCase} />
            <a href="#approach">
              <span className="eyebrow">Partner referral</span>
              <h3>What gets lost between a shop listing and sign-up? <span aria-hidden="true">↓</span></h3>
              <p>I prototyped what a driver sees when a partner link preserves their shop choice and when it sends them back to a local search.</p>
              <span className="status status-evolving">Prototype</span>
            </a>
          </div>
          <details className="more-work">
            <summary>More work <span>Lifecycle infrastructure &amp; customer feedback</span></summary>
            <div className="supporting-work">
              {supportingCases.map(item => <WorkLink item={item} key={item.slug} />)}
            </div>
          </details>
        </section>
        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="approach wrap">
            <div className="approach-intro">
              <p className="eyebrow">Partner prototype</p>
              <h2 id="approach-title">Is it cheaper, or is something missing?</h2>
              <p>Imagine picking a shop on a partner’s map. You want to know what you’ll pay before you create an account.</p>
              <p>I built an AI-assisted prototype spanning both sites. Once the driver could compare prices, another problem surfaced. A shop that only quoted the oil change could look cheaper than one that priced both services.</p>
              <p>I ranked complete estimates first and named the missing service on each partial quote.</p>
              <details className="pilot-note">
                <summary>Why I proposed a smaller pilot</summary>
                <p>I recommended keeping the existing sign-up flow for the first test. Few clicks would send us back to the offer or its placement. If drivers reached the form and left, we’d investigate sign-up before investing in guest checkout.</p>
              </details>
            </div>
            <EstimateDemo />
          </div>
        </section>
        <footer className="site-footer wrap" id="contact">
          <div><p className="eyebrow">Get in touch</p><h2>Let’s talk product.</h2><a className="primary-link" href="https://www.linkedin.com/in/brandonclocke/" target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a></div>
          <div className="footer-note"><p>Brandon Locke<br/><span>Consumer Product Manager at CarAdvise</span></p><a href="#main">Back to top <span aria-hidden="true">↑</span></a></div>
        </footer>
      </main>
    </>
  );
}

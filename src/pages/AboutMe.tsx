import { aboutContent } from '@/data/about';

/**
 * '/' — lead statement across the page, then one full-width paragraph and an
 * "open to roles" pill. No load animation by design: the page renders static.
 */
export default function AboutMe() {
  return (
    <main className="wrap">
      <section className="hero">
        <div>
          <p className="lead">
            {aboutContent.leadPrefix}
            <strong className="lead-name">{aboutContent.leadName}</strong>
            {aboutContent.leadSuffix}
          </p>

          <p className="about-body">
            {aboutContent.bodyPrefix}
            <a
              className="keyword keyword-blue"
              href={aboutContent.umiHref}
              target="_blank"
              rel="noreferrer"
            >
              {aboutContent.bodyKeyword}
            </a>
            {aboutContent.bodySuffix}
            <a
              className="fusion-repo-link"
              href={aboutContent.umiHref}
              target="_blank"
              rel="noreferrer"
            >
              {aboutContent.umiLinkLabel}
            </a>
          </p>

          <p className="about-status">
            <span className="live-pill">
              <span className="dot dot-green" aria-hidden="true" />
              {aboutContent.status}
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}

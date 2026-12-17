import { experienceContent } from '@/data/experience';

/**
 * '/experience' — Direction K2 "The Journey, refined" from
 * scratchpad/work-exp-v3-directions.template.html (#dirK2).
 * One reading column, one left edge: a thin ink rail with horizontal ticks
 * (a ruler, not circles-on-a-line) carries the eye through each role — an
 * intro paragraph, then the work as plain bullets. No load animation by
 * design: the page renders static.
 */

export default function WorkExperience() {
  return (
    <main className="wrap">
      <section className="hero exp-hero">
        <div className="story" style={{ width: '100%' }}>
          <p className="eyebrow">{experienceContent.eyebrow}</p>
          <h1 className="page-lead">{experienceContent.lead}</h1>

          {experienceContent.entries.map((entry) => (
            <article key={entry.id} className={`journey2 co-${entry.id}`}>
              <div className="jr-head">
                <span className="jr-num">{entry.chapter}</span>
                <h2 className="jr-role">{entry.role}</h2>
                <span className="jr-co">
                  {entry.companyHref ? (
                    <a
                      className={`keyword keyword-${entry.companyKeyword}`}
                      href={entry.companyHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {entry.company}
                    </a>
                  ) : (
                    <span className={`keyword keyword-${entry.companyKeyword}`}>{entry.company}</span>
                  )}
                </span>
              </div>
              <p className="jr-dates">{entry.meta}</p>

              <div className="path2">
                <div className="stop2">
                  <p className="stop2-text">{entry.intro}</p>
                </div>

                {entry.bullets && (
                  <div className="stop2">
                    <ul className="bullets">
                      {entry.bullets.map((bullet) => (
                        <li key={bullet}>
                          <span className="arr">+</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

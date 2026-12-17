import { projectsContent } from '@/data/projects';

/**
 * '/projects' — bordered cards from Direction E "Teardown Sheets"
 * (scratchpad/projects-directions.template.html #dirE), cut down to the short
 * form: name, small label and status pill in the head, then one paragraph and
 * one link. No entrance animation by design.
 */
export default function Projects() {
  return (
    <main className="wrap">
      <section className="hero exp-hero">
        <div style={{ width: '100%' }}>
          <p className="eyebrow">{projectsContent.eyebrow}</p>
          <h1 className="page-lead">
            {projectsContent.leadPrefix}
            <strong>{projectsContent.leadBold}</strong>.
          </h1>

          <div className="sheets">
            {projectsContent.sheets.map((sheet) => (
              <article key={sheet.id} className="sheet">
                <div className="sheet-head">
                  <div className="sheet-head-left">
                    <h2 className="sheet-name">{sheet.name}</h2>
                    <span className="sheet-cat">{sheet.category}</span>
                  </div>
                  <span className="live-pill">
                    {sheet.live && <span className="dot dot-green" aria-hidden="true" />}
                    {sheet.statusLabel}
                  </span>
                </div>

                <div className="sheet-val sheet-summary">
                  <p>{sheet.text}</p>
                  <a className="ev-link" href={sheet.source.href} target="_blank" rel="noreferrer">
                    {sheet.source.label}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

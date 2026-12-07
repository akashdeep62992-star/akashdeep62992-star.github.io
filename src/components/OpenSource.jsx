import { contributions } from '../data/profile.js'
import SectionHead from './SectionHead.jsx'

export default function OpenSource() {
  return (
    <section id="open-source">
      <div className="wrap">
        <SectionHead label="Contributions" title="Open source">
          Pull requests reviewed and merged by the maintainers of each project.
        </SectionHead>
        <div className="achievements">
          {contributions.map((c) => (
            <article key={c.url} className="achievement">
              <span className="state live">Merged · {c.when}</span>
              <h3>{c.project}</h3>
              <p>{c.text}</p>
              <div className="tags">
                {c.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <a className="pr-link" href={c.url} target="_blank" rel="noopener noreferrer">{c.ref}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

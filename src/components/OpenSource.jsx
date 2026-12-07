import { contributions } from '../data/profile.js'
import SectionHead from './SectionHead.jsx'

export default function OpenSource() {
  return (
    <section id="open-source" className="sky">
      <div className="wrap">
        <SectionHead title="Open source">
          Pull requests reviewed and merged by the maintainers of each project.
        </SectionHead>
        <ul className="ledger">
          {contributions.map((c) => (
            <li key={c.url}>
              <h3>{c.project}</h3>
              <div>
                <p>{c.text}</p>
                <p className="stack">{c.tags.join(', ')}</p>
              </div>
              <div className="ledger-ref">
                <span>Merged {c.when}</span>
                <a href={c.url} target="_blank" rel="noopener noreferrer">{c.ref}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

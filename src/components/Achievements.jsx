import { achievements } from '../data/profile.js'
import SectionHead from './SectionHead.jsx'

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="wrap">
        <SectionHead label="Recognition" title="Achievements" />
        <div className="achievements">
          {achievements.map((a) => (
            <article key={a.title} className="achievement">
              <span className="state live">{a.result}</span>
              <h3>{a.title}</h3>
              <span className="label">{a.org} · {a.when}</span>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

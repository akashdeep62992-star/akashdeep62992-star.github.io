import { achievements } from '../data/profile.js'

export default function Achievements() {
  return (
    <section id="achievements" className="sun">
      <div className="wrap">
        <h2>Achievements</h2>
        {achievements.map((a) => (
          <article key={a.title} className="award">
            <p className="award-result">{a.result}</p>
            <div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <p>{a.org}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import { timeline } from '../data/profile.js'
import SectionHead from './SectionHead.jsx'

export default function Now() {
  return (
    <section id="now" className="mist">
      <div className="wrap">
        <SectionHead title="What I'm working on" />
        <div className="now">
          <dl className="now-list">
            <div><dt>Learning</dt><dd>System design, BullMQ + Redis, CI/CD with GitHub Actions</dd></div>
            <div>
              <dt>Building</dt>
              <dd>
                DevPulse v2
                <ul>
                  <li>background workers on a queue</li>
                  <li>webhook alerts</li>
                  <li>SSL certificate expiry checks</li>
                  <li>OpenAPI docs</li>
                </ul>
              </dd>
            </div>
            <div><dt>Contributing</dt><dd>Python and Node.js open source</dd></div>
            <div><dt>Goal</dt><dd>GSoC / LFX Mentorship 2027</dd></div>
          </dl>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.title}>
                <span className="when">{t.when}</span>
                <div><b>{t.title}</b><span>{t.text}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

import { Fragment } from 'react'
import { skills } from '../data/profile.js'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead title="What I work with">
          Grouped by where it sits in the stack. Everything here is used in at least one project above.
        </SectionHead>
        <dl className="skills">
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>
                {s.items.map((item, i) => (
                  <Fragment key={item}>{i > 0 && ', '}<span>{item}</span></Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

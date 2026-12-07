import Diagram from './Diagram.jsx'

export default function ProjectCard({ project: p }) {
  return (
    <article className="project">
      <div className="p-main">
        <h3>{p.name}</h3>
        <p className="p-kicker">{p.kicker}</p>
        <p className="desc">{p.description}</p>
        <ul>
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <div className="p-links">
          {p.demo && (
            <a className="btn primary" href={p.demo} target="_blank" rel="noopener noreferrer">Live demo</a>
          )}
          <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">Source code</a>
        </div>
      </div>
      <div className="p-side">
        <figure>
          <figcaption>{p.sideLabel}</figcaption>
          <Diagram id={p.id} />
        </figure>
        <dl className="stats">
          {p.stats.map(([value, caption]) => (
            <div key={caption}><dt>{caption}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <p className="stack">{p.tags.join(', ')}</p>
      </div>
    </article>
  )
}

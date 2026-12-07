import { projects } from '../data/profile.js'

export default function StatusBoard() {
  return (
    <aside className="index" aria-label="Project status">
      <div className="wrap">
        <div className="index-row">
          {projects.map((p) => (
            <a key={p.id} href={p.demo ?? p.repo} target="_blank" rel="noopener noreferrer">
              <span className="index-name">{p.shortName ?? p.name}</span>
              <span className="index-state">{p.status === 'live' ? 'Live' : 'Source'}</span>
              <span className="index-host">{p.host}</span>
            </a>
          ))}
        </div>
        <p>Free-tier hosting on Render: first load can take ~30s while the server wakes up.</p>
      </div>
    </aside>
  )
}

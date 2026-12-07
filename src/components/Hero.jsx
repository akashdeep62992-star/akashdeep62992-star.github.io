import { profile, projects } from '../data/profile.js'
import { GitHubIcon, LinkedInIcon } from './Icons.jsx'
import StatusBoard from './StatusBoard.jsx'

export default function Hero() {
  const live = projects.filter((p) => p.status === 'live').length
  return (
    <>
      <div className="hero">
        <picture className="portrait">
          <source srcSet={`${import.meta.env.BASE_URL}akash.webp`} type="image/webp" />
          <img
            src={`${import.meta.env.BASE_URL}akash.jpg`}
            alt={`Portrait of ${profile.name}`}
            width="480"
            height="581"
          />
        </picture>
        <div className="hero-head">
          <p className="who"><strong>{profile.name}</strong> {profile.role}</p>
          <h1>I build backends that stay up.</h1>
        </div>
        <div className="hero-body">
          <p className="lede">
            I'm {profile.name}, a backend developer. I design APIs, background jobs and data pipelines in
            Node.js and Python, test them, and ship them to production. Right now I'm contributing to open
            source on the way to Google Summer of Code and LFX Mentorship.
          </p>
          <p className="open-to">Open to backend roles &amp; internships</p>
          <div className="actions">
            <a className="btn primary" href="#work">See my projects</a>
            <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon /> GitHub
            </a>
            {profile.linkedin && (
              <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
            )}
            {profile.resume && (
              <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
            )}
          </div>
          <ul className="facts">
            <li><b>{projects.length}</b> shipped projects</li>
            <li><b>{live}</b> live deployments</li>
            <li><b>JS, Python</b> primary languages</li>
          </ul>
        </div>
      </div>
      <StatusBoard />
    </>
  )
}

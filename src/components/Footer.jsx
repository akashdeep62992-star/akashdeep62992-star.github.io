import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="shirt">
      <div className="wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>status: all systems operational</span>
      </div>
    </footer>
  )
}

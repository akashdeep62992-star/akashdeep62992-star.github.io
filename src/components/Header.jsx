const links = [
  { href: '#work', label: 'Work' },
  { href: '#open-source', label: 'Open source' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#skills', label: 'Skills' },
  { href: '#now', label: 'Now' },
]

export default function Header() {
  return (
    <header className="top">
      <a className="brand" href="#top">akashdeep.dev</a>
      <nav className="links" aria-label="Sections">
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
        <a className="cta" href="#contact">Contact</a>
      </nav>
    </header>
  )
}

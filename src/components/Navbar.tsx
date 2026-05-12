export default function Navbar() {
  const links = ['About', 'Skills', 'Projects', 'Certifications', 'Contact']

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-sm border-b border-blush/30">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <span className="font-display text-coral text-lg tracking-wide">Rio.</span>
        <ul className="flex gap-6">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="text-sm text-muted hover:text-coral transition-colors"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8 bg-[var(--bg)]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="mono text-sm text-[#3b82f6]">Bibhuti Bhusan Dash</span>
        <span className="text-[#1e293b] text-xs">
          © {new Date().getFullYear()} · Full Stack Python Developer
        </span>
        <div className="flex gap-4">
          {[
            { href: 'https://github.com/imdash19', label: 'GitHub' },
            { href: 'https://www.linkedin.com/in/bibhuti-bhusan-dash-635195264/', label: 'LinkedIn' },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
              className="text-xs text-[#334155] hover:text-[#60a5fa] transition-colors">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

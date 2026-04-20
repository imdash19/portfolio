import resumePdf from '/resume.pdf'
import { useState, useEffect } from 'react'

const links = ['About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#080c14]/90 backdrop-blur-xl border-b border-[rgba(59,130,246,0.1)]' : ''}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        <a href="#hero" className="mono text-[#60a5fa] text-sm font-medium tracking-wide">
          &lt;bibhuti /&gt;
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="px-4 py-2 text-sm text-[#64748b] hover:text-white rounded-lg hover:bg-white/5 transition-all">
              {l}
            </a>
          ))}
        </nav>

        <a
          href={resumePdf}
          download="Bibhuti_Resume.pdf"
          className="hidden md:flex items-center gap-2 btn-primary py-2 px-5 text-sm"
        >
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 15V3m0 12l-4-4m4 4l4-4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17l.621 2.485A2 2 0 004.561 21h14.878a2 2 0 001.94-1.515L22 17" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Resume
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden text-[#64748b] hover:text-white p-1">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open
              ? <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              : <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0d1220] border-t border-[rgba(59,130,246,0.1)] px-6 py-5 flex flex-col gap-3">
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="text-sm text-[#64748b] hover:text-white py-1 transition-colors">
              {l}
            </a>
          ))}
          <a href={resumePdf} download="Bibhuti_Resume.pdf"
            className="btn-primary mt-2 w-fit text-sm py-2 px-5 flex items-center gap-2">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 15V3m0 12l-4-4m4 4l4-4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17l.621 2.485A2 2 0 004.561 21h14.878a2 2 0 001.94-1.515L22 17" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Resume
          </a>
        </div>
      )}
    </header>
  )
}

import resumePdf from '/resume.pdf'
const contacts = [
  {
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/imdash19',
    href: 'https://github.com/imdash19',
  },
  {
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/bibhuti-bhusan-dash',
    href: 'https://www.linkedin.com/in/bibhuti-bhusan-dash-635195264/',
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="2" y="4" width="20" height="16" rx="3" />
        <path d="m2 7 10 7 10-7" strokeLinecap="round" />
      </svg>
    ),
    label: 'Email',
    value: 'bibhutibhushandash0@gmail.com',
    href: 'mailto:bibhutibhushandash0@gmail.com',
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Phone',
    value: '+91 9438728813',
    href: 'tel:+919438728813',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-28 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="section-line">
          <span className="mono text-xs text-[#3b82f6] uppercase tracking-widest">Contact</span>
          <h2 className="text-4xl font-bold text-white mt-1">Let's Work Together</h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-12">
          <div>
            <p className="text-[#64748b] text-base leading-relaxed mb-8 max-w-md">
              I'm actively seeking entry-level software engineering roles and open to
              freelance projects. Got something in mind? Reach out — I respond quickly.
            </p>
            <div className="flex flex-col gap-3">
              {contacts.map(c => (
                <a key={c.label} href={c.href}
                  target={c.label !== 'Email' && c.label !== 'Phone' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] hover:border-[rgba(59,130,246,0.35)] hover:bg-[rgba(59,130,246,0.04)] transition-all">
                  <span className="text-[#475569] group-hover:text-[#60a5fa] transition-colors shrink-0">{c.icon}</span>
                  <div className="min-w-0">
                    <div className="mono text-[10px] text-[#334155] uppercase tracking-wider mb-0.5">{c.label}</div>
                    <div className="text-sm text-[#94a3b8] group-hover:text-white transition-colors truncate">{c.value}</div>
                  </div>
                  <svg className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-[#3b82f6]"
                    width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[rgba(59,130,246,0.2)] bg-gradient-to-br from-[rgba(59,130,246,0.08)] to-[rgba(99,102,241,0.05)] p-8 flex flex-col justify-center glow">
            <div className="text-4xl mb-4">👋</div>
            <h3 className="text-2xl font-bold text-white mb-3">Ready to build something?</h3>
            <p className="text-[#64748b] text-sm mb-6 leading-relaxed">
              Whether it's a new project from scratch, contributing to an existing codebase,
              or an entry-level role — I'd love to connect.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="mailto:bibhutibhushandash0@gmail.com" className="btn-primary w-fit">
                Send an Email
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href={resumePdf} download="Bibhuti_Resume.pdf" className="btn-ghost w-fit">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 16l-4-4h3V4h2v8h3l-4 4z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 20h16" strokeLinecap="round"/>
                </svg>
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

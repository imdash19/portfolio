import bannerImg from '/banner.png'
import resumePdf from '/resume.pdf'

export default function Hero() {
  return (
    <section id="hero" className="mesh-bg min-h-screen flex items-center relative overflow-hidden">

      <div className="absolute top-32 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)' }} />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

          {/* LEFT — text */}
          <div className="flex-1 max-w-xl">
            <div className="fade-up delay-1 inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-[rgba(59,130,246,0.25)] bg-[rgba(59,130,246,0.08)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="mono text-xs text-[#93c5fd]">Available for work</span>
            </div>

            <h1 className="fade-up delay-2 text-5xl sm:text-6xl lg:text-7xl font-black leading-none tracking-tight mb-4">
              <span className="text-white block">Hi, I'm</span>
              <span className="text-gradient block">Bibhuti.</span>
            </h1>

            <p className="fade-up delay-3 text-xl text-[#64748b] font-light mb-3">
              Full Stack Python Developer
            </p>

            <p className="fade-up delay-3 text-base text-[#475569] leading-relaxed mb-8">
              CS graduate skilled in building scalable web applications and REST APIs
              using Django, Python, MySQL &amp; PostgreSQL. Passionate about clean code
              and robust backend systems.
            </p>

            <div className="fade-up delay-4 flex flex-wrap gap-4 mb-10">
              <a href="#projects" className="btn-primary">
                View Projects
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href={resumePdf} download="Bibhuti_Resume.pdf" className="btn-ghost">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 15V3m0 12l-4-4m4 4l4-4" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 17l.621 2.485A2 2 0 004.561 21h14.878a2 2 0 001.94-1.515L22 17" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Download Resume
              </a>
            </div>

            <div className="fade-up delay-4 flex flex-wrap gap-8">
              {[
                { n: '4+', label: 'Projects Built' },
                { n: '650+', label: 'Problems Solved' },
                { n: '8.26', label: 'CGPA' },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-3xl font-black text-white">{s.n}</div>
                  <div className="mono text-xs text-[#475569] mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — banner illustration */}
          <div className="fade-up delay-2 flex-shrink-0 w-full max-w-sm lg:max-w-md xl:max-w-lg">
            <div className="relative rounded-2xl overflow-hidden border border-[rgba(59,130,246,0.2)] glow">
              <img
                src={bannerImg}
                alt="Developer at work"
                className="w-full h-auto object-cover"
              />
              {/* overlay gradient at bottom for blend */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080c14]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="mono text-[10px] text-[#334155] uppercase tracking-widest">scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[var(--blue)] to-transparent" />
      </div>
    </section>
  )
}

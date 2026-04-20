const groups = [
  {
    label: 'Frontend',
    icon: '🖥',
    color: 'rgba(59,130,246,0.12)',
    border: 'rgba(59,130,246,0.25)',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    label: 'Backend',
    icon: '⚙️',
    color: 'rgba(99,102,241,0.12)',
    border: 'rgba(99,102,241,0.25)',
    skills: ['Python', 'Django', 'Flask', 'FastAPI', 'REST API'],
  },
  {
    label: 'Databases',
    icon: '🗄',
    color: 'rgba(20,184,166,0.1)',
    border: 'rgba(20,184,166,0.25)',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    label: 'Tools & CS',
    icon: '🛠',
    color: 'rgba(234,179,8,0.08)',
    border: 'rgba(234,179,8,0.2)',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'OOP', 'DBMS', 'SDLC'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="section-line">
          <span className="mono text-xs text-[#3b82f6] uppercase tracking-widest">Skills</span>
          <h2 className="text-4xl font-bold text-white mt-1">Tech Stack</h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {groups.map(g => (
            <div key={g.label}
              className="rounded-2xl p-6 border transition-all duration-300 card-glow"
              style={{ background: g.color, borderColor: g.border }}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{g.icon}</span>
                <h3 className="font-semibold text-white text-sm">{g.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.skills.map(s => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          {groups.flatMap(g => g.skills).map(s => (
            <span key={s}
              className="px-4 py-2 rounded-full text-sm text-[#94a3b8] border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] hover:border-[rgba(59,130,246,0.4)] hover:text-[#93c5fd] transition-all cursor-default">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

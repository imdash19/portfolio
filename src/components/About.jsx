export default function About() {
  return (
    <section id="about" className="py-28 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="section-line">
          <span className="mono text-xs text-[#3b82f6] uppercase tracking-widest">About Me</span>
          <h2 className="text-4xl font-bold text-white mt-1">Who I Am</h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-4 text-[#64748b] text-base leading-relaxed">
            <p>
              I'm <span className="text-[#93c5fd] font-medium">Bibhuti Bhusan Dash</span>, a Computer Science graduate
              from Srinix College of Engineering, Balasore with a CGPA of 8.26. I'm a Full Stack
              Python Developer trained at Naresh i Technologies, Hyderabad.
            </p>
            <p>
              I specialize in building scalable web applications and REST APIs using Django, MySQL,
              and PostgreSQL. I've built projects like ProjectHUB, Blood Bank Management System,
              and an Online Exam Portal — focusing on clean architecture, authentication, and
              efficient database design.
            </p>
            <p>
              I've solved 1000+ coding problems in Python and have hands-on experience with
              Git, GitHub, and Postman. I'm actively seeking an entry-level software engineering
              role to contribute to real-world solutions.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            {[
              { icon: '📍', label: 'Location', value: 'Hyderabad, Telangana' },
              { icon: '🎓', label: 'Education', value: 'B.Tech CSE — 8.26 CGPA' },
              { icon: '💼', label: 'Focus', value: 'Full Stack Python Dev' },
              { icon: '🟢', label: 'Status', value: 'Open to work' },
              { icon: '✉️', label: 'Email', value: 'bibhutibhushandash0@gmail.com' },
            ].map(item => (
              <div key={item.label}
                className="flex items-center gap-4 px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
                <span className="text-lg">{item.icon}</span>
                <div>
                  <div className="mono text-[10px] text-[#334155] uppercase tracking-wider">{item.label}</div>
                  <div className="text-sm text-[#cbd5e1] font-medium mt-0.5">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

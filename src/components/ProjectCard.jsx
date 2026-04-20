export default function ProjectCard({ project, index }) {
  const techs = Array.isArray(project.tech_stack)
    ? project.tech_stack.map(t => (typeof t === 'object' && t !== null ? t.name : t)).filter(Boolean)
    : typeof project.tech_stack === 'string'
    ? project.tech_stack.split(',').map(t => t.trim()).filter(Boolean)
    : []

  // Handle every possible field name the API might use for links
  const liveUrl =
    project.live_url ||
    project.demo_url ||
    project.live_link ||
    project.demo_link ||
    project.website ||
    project.url ||
    null

  const repoUrl =
    project.repo_url ||
    project.github_url ||
    project.github ||
    project.source_url ||
    project.repository ||
    project.repo ||
    project.repo_link ||
    project.github_link ||
    null

  // Keep the project name exactly as returned from API — no renaming
  const title = project.title || project.name || 'Untitled'
  const desc = project.description || ''

  return (
    <div className="group relative flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 card-glow overflow-hidden h-full">

      {/* top accent line on hover */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(59,130,246,0.6)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* icon */}
      <div className="w-10 h-10 rounded-xl bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.2)] flex items-center justify-center text-[#60a5fa] mb-4 shrink-0">
        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* title */}
      <h3 className="text-white font-semibold text-base mb-2 group-hover:text-[#93c5fd] transition-colors leading-snug">
        {title}
      </h3>

      {/* description */}
      <p className="text-[#475569] text-sm leading-relaxed flex-1 mb-4">
        {desc.length > 110 ? desc.slice(0, 110) + '…' : desc || 'No description available.'}
      </p>

      {/* tech stack badges */}
      {techs.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {techs.slice(0, 4).map((t, i) => (
            <span key={i} className="tag">{t}</span>
          ))}
          {techs.length > 4 && (
            <span className="mono text-[11px] text-[#334155] px-2 py-1">+{techs.length - 4}</span>
          )}
        </div>
      )}

      {/* SEPARATE GitHub + Live Demo buttons */}
      {(liveUrl || repoUrl) && (
        <div className="flex gap-3 pt-4 border-t border-[rgba(255,255,255,0.04)]">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View source code on GitHub"
              className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-[#64748b] hover:text-white hover:border-[rgba(255,255,255,0.2)] transition-all text-xs font-medium"
            >
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View live project"
              className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-[rgba(59,130,246,0.3)] bg-[rgba(59,130,246,0.08)] text-[#60a5fa] hover:bg-[rgba(59,130,246,0.18)] hover:border-[rgba(59,130,246,0.5)] transition-all text-xs font-medium"
            >
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" strokeLinecap="round" />
              </svg>
              Live Demo
            </a>
          )}
        </div>
      )}

      {/* Debug helper: shows in browser console what fields the API returned */}
      {typeof window !== 'undefined' && index === 0 && console.log('[API] First project fields:', Object.keys(project), project)}
    </div>
  )
}

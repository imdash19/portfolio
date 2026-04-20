import { useState, useEffect } from 'react'
import { fetchProjects } from '../services/api'
import ProjectCard from './ProjectCard'

function Skeleton() {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 animate-pulse">
      <div className="w-10 h-10 rounded-xl bg-white/5 mb-4" />
      <div className="h-4 bg-white/5 rounded w-2/3 mb-3" />
      <div className="h-3 bg-white/5 rounded w-full mb-2" />
      <div className="h-3 bg-white/5 rounded w-4/5 mb-2" />
      <div className="h-3 bg-white/5 rounded w-3/5 mb-5" />
      <div className="flex gap-2 pt-4 border-t border-white/5">
        <div className="h-5 w-14 bg-white/5 rounded" />
        <div className="h-5 w-16 bg-white/5 rounded" />
        <div className="h-5 w-12 bg-white/5 rounded" />
      </div>
    </div>
  )
}

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = () => {
    setLoading(true)
    setError(null)
    fetchProjects()
      .then(data => {
        const list = Array.isArray(data) ? data : data.results || data.projects || []
        setProjects(list)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  return (
    <section id="projects" className="py-28 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex items-end justify-between mb-12">
          <div className="section-line">
            <span className="mono text-xs text-[#3b82f6] uppercase tracking-widest">Projects</span>
            <h2 className="text-4xl font-bold text-white mt-1">Things I've Built</h2>
          </div>
          {!loading && !error && (
            <span className="mono text-xs text-[#334155]">{projects.length} projects</span>
          )}
        </div>

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)}
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-20 rounded-2xl border border-[rgba(239,68,68,0.15)] bg-[rgba(239,68,68,0.04)]">
            <p className="text-[#ef4444] mono text-sm mb-4">Failed to load projects</p>
            <p className="text-[#475569] text-sm mb-6">{error}</p>
            <button onClick={load}
              className="btn-ghost text-sm py-2 px-5">
              Try again
            </button>
          </div>
        )}

        {!loading && !error && projects.length === 0 && (
          <p className="text-[#334155] text-sm">No projects found.</p>
        )}

        {!loading && !error && projects.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <ProjectCard key={p.id ?? i} project={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

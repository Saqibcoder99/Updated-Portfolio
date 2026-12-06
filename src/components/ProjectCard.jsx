import { useEffect, useRef } from 'react'
import { ExternalLink, Github } from 'lucide-react'

export default function ProjectCard({ project }) {
  const ref = useRef(null)
  const raf = useRef(0)
  const reduce = useRef(false)

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return () => cancelAnimationFrame(raf.current)
  }, [])

  // 3D tilt: mouse only, batched with requestAnimationFrame.
  const move = (e) => {
    if (e.pointerType !== 'mouse' || reduce.current) return
    const { clientX, clientY } = e
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--ry', `${((clientX - r.left) / r.width - 0.5) * 8}deg`)
      el.style.setProperty('--rx', `${-((clientY - r.top) / r.height - 0.5) * 8}deg`)
    })
  }
  const leave = () => {
    cancelAnimationFrame(raf.current)
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }

  // The screenshot itself opens the live demo (bigger tap target on phones).
  const Media = project.liveUrl ? 'a' : 'div'
  const mediaProps = project.liveUrl
    ? { href: project.liveUrl, target: '_blank', rel: 'noopener noreferrer', tabIndex: -1, 'aria-hidden': true }
    : {}

  return (
    // The wrapper is revealed on scroll; the article handles the 3D tilt.
    <div className="project-wrap" data-reveal>
      <article className="project glass" ref={ref} onPointerMove={move} onPointerLeave={leave}>
        <Media className="project-media" {...mediaProps}>
          {project.image ? (
            <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" decoding="async" width="960" height="600" />
          ) : (
            <div className="project-placeholder" role="img" aria-label="Screenshot placeholder">
              <span>Add a screenshot</span>
            </div>
          )}
          <span className="project-overlay" aria-hidden="true">
            {project.liveUrl && <span className="project-view"><ExternalLink size={16} /> Open live demo</span>}
          </span>
        </Media>
        <div className="project-body">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="tags" aria-label="Technologies used">
            {project.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <div className="project-actions">
            {project.liveUrl ? (
              <a className="btn btn-primary btn-sm" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={16} /> Live demo
              </a>
            ) : (
              <span className="btn btn-ghost btn-sm is-disabled" aria-disabled="true">Live demo soon</span>
            )}
            <a className="btn btn-ghost btn-sm" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub
            </a>
          </div>
        </div>
      </article>
    </div>
  )
}

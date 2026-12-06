import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/siteData.js'

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section-title" data-reveal>Featured projects</h2>
        <div className="projects-grid">
          {projects.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  )
}

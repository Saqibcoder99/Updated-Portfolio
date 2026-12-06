import { GraduationCap, BookOpen, MapPin, Sparkles } from 'lucide-react'
import { about } from '../data/siteData.js'

const icons = { GraduationCap, BookOpen, MapPin, Sparkles }

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <h2 id="about-title" className="section-title" data-reveal>{about.title}</h2>
        <div className="bento">
          <article className="card glass bento-story" data-reveal>
            {about.story.map((p) => <p key={p}>{p}</p>)}
          </article>
          {about.facts.map((f) => {
            const Icon = icons[f.icon]
            return (
              <article key={f.title} className="card glass bento-fact" data-reveal>
                <span className="icon-bubble"><Icon size={20} /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import { FileCode2, Palette, Braces, LayoutGrid, Atom, Github } from 'lucide-react'
import { skills } from '../data/siteData.js'

const icons = { FileCode2, Palette, Braces, LayoutGrid, Atom, Github }

// Cursor-following spotlight, set through CSS variables (cheap, no re-render).
function spotlight(e) {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section-title" data-reveal>The tools I build with</h2>
        <ul className="skills-grid">
          {skills.map((s) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.name} data-reveal>
                <div className="card glass skill" onPointerMove={spotlight}>
                  <span className="icon-bubble"><Icon size={26} /></span>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

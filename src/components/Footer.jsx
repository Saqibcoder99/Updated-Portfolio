import { ArrowUp } from 'lucide-react'
import SocialLinks from './SocialLinks.jsx'
import { profile } from '../data/siteData.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-role">{profile.role}</p>
        </div>
        <SocialLinks />
        <button className="btn btn-ghost btn-sm" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ArrowUp size={16} /> Back to top
        </button>
      </div>
      <p className="container copyright">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}

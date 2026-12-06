import { Github, Linkedin } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { profile } from '../data/siteData.js'

// One place for the social icons (used in hero, contact and footer).
export default function SocialLinks({ className = '', whatsapp = true }) {
  const ext = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <div className={`socials ${className}`.trim()}>
      <a href={profile.github} {...ext} aria-label="GitHub profile"><Github size={20} /></a>
      <a href={profile.linkedin} {...ext} aria-label="LinkedIn profile"><Linkedin size={20} /></a>
      {whatsapp && profile.whatsapp && (
        <a href={profile.whatsapp} {...ext} aria-label="Chat on WhatsApp"><WhatsAppIcon size={20} /></a>
      )}
    </div>
  )
}

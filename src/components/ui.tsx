import { motion } from 'framer-motion'
import { ArrowUpRight, Download } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile } from '../data/site'

export const GitHubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0a8 8 0 0 0-2.5 15.6c.4.1.55-.17.55-.38v-1.5c-2.22.48-2.69-1.07-2.69-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.77-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
  </svg>
)

export const LinkedInIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M0 1.1C0 .5.5 0 1.2 0h13.6c.7 0 1.2.5 1.2 1.1v13.8c0 .6-.5 1.1-1.2 1.1H1.2C.5 16 0 15.5 0 14.9V1.1Zm4.9 12.3V6.2H2.5v7.2h2.4ZM3.7 5.2a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm4.9 8.2v-4c0-.2 0-.4.1-.6.2-.4.6-.9 1.2-.9.9 0 1.2.7 1.2 1.7v3.8h2.4V9.3c0-2.2-1.2-3.3-2.7-3.3-1.3 0-1.8.7-2.2 1.2v-1H6.2c0 .7 0 7.2 0 7.2h2.4Z" />
  </svg>
)

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function External({ href, children, className = 'link' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

export function ResumeButton({ className = 'btn-line' }: { className?: string }) {
  return (
    <a className={className} href={profile.resumeFile} download="Keerthana-K-Resume.pdf">
      <Download size={16} aria-hidden="true" /> Download Resume
    </a>
  )
}

/** Renders "[Add: ...]" segments as visibly marked placeholders. */
export function Text({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\[Add:[^\]]*\])/).map((part, i) =>
        part.startsWith('[Add:') ? (
          <mark key={i} className="border border-dashed border-accent bg-tint px-1.5 text-[0.92em] text-ink">{part.slice(1, -1)}</mark>
        ) : (
          part
        ),
      )}
    </>
  )
}

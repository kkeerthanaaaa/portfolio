import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const toggle = () => {
    setDark(!dark)
    try { localStorage.setItem('theme', dark ? 'light' : 'dark') } catch { /* storage unavailable */ }
  }

  useEffect(() => {
    setOpen(false)
    if (pathname !== '/') return setCurrent(pathname.startsWith('/projects') ? 'work' : '')
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      const passed = links.filter((l) => (document.getElementById(l.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4)
      setCurrent(atEnd ? 'contact' : passed.at(-1)?.id ?? '')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" onClick={() => window.scrollTo({ top: 0 })} className="font-serif text-2xl italic">Keerthana K.</Link>
        <div className="flex items-center gap-1">
          <ul className="mr-4 hidden gap-7 md:flex">
            {links.map((l) => (
              <li key={l.id} className="relative">
                <Link to="/" state={{ section: l.id }} aria-current={current === l.id ? 'true' : undefined} className="block py-2 text-sm text-soft transition-colors hover:text-ink aria-[current]:text-ink">
                  {l.label}
                </Link>
                {current === l.id && <motion.span layoutId="nav-line" className="absolute inset-x-0 bottom-0.5 h-px bg-accent" />}
              </li>
            ))}
          </ul>
          <button onClick={toggle} className="grid size-11 cursor-pointer place-items-center" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line md:hidden">
            <ul className="wrap py-3">
              {links.map((l) => (
                <li key={l.id}>
                  <Link to="/" state={{ section: l.id }} onClick={() => setOpen(false)} className="block py-2 font-serif text-3xl">{l.label}</Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

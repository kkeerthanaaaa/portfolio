import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Component, StrictMode, useEffect, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource-variable/dm-sans'
import './index.css'
import Nav from './components/Nav'
import { featured } from './data/projects'
import CaseStudy from './pages/CaseStudy'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Projects from './pages/Projects'

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? (
      <p className="wrap py-32 text-center">Something went wrong. <button className="link" onClick={() => location.reload()}>Reload the page</button></p>
    ) : this.props.children
  }
}

function Page() {
  const location = useLocation()
  const { pathname, state, key } = location

  useEffect(() => {
    const study = featured.find((p) => pathname === `/projects/${p.slug}`)
    document.title = study ? `${study.title} · Keerthana K.` : pathname === '/projects' ? 'All Projects · Keerthana K.' : 'Keerthana K. · AI & Machine Learning Engineer'
  }, [pathname])

  // Section links: wait for the page transition, then scroll.
  useEffect(() => {
    const id = (state as { section?: string } | null)?.section
    if (!id) return
    const timer = setInterval(() => {
      const el = document.getElementById(id)
      if (el) { el.scrollIntoView(); clearInterval(timer) }
    }, 60)
    const stop = setTimeout(() => clearInterval(timer), 1500)
    return () => { clearInterval(timer); clearTimeout(stop) }
  }, [state, key])

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
      <motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

// The single-file preview build has no server, so it routes with the URL hash.
const Router = import.meta.env.MODE === 'single' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <Router>
          <a href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m?.setAttribute('tabindex', '-1'); m?.focus() }} className="sr-only z-50 bg-accent p-3 text-paper focus:not-sr-only focus:fixed">Skip to content</a>
          <Nav />
          <Page />
          <footer className="border-t border-line py-8 text-sm text-soft"><p className="wrap">© {new Date().getFullYear()} Keerthana K. · Bengaluru, India</p></footer>
        </Router>
      </MotionConfig>
    </ErrorBoundary>
  </StrictMode>,
)

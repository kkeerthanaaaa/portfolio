import { AnimatePresence, motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { External } from '../components/ui'
import { categories, others } from '../data/projects'

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const category = params.get('c') ?? 'All'

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value && value !== 'All') next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = others.filter((p) => {
    const hay = [p.title, p.description, p.category, ...p.stack].join(' ').toLowerCase()
    return (category === 'All' || p.category === category) && words.every((w) => hay.includes(w))
  })

  return (
    <section className="wrap py-14 sm:py-20">
      <h1 className="text-[clamp(3rem,8vw,5.5rem)] tracking-tight">All <em>projects</em></h1>
      <p className="mt-3 max-w-lg text-soft">Work beyond the three featured on the home page.</p>

      <label className="mt-10 flex max-w-md items-center gap-3 border-b border-line focus-within:border-accent">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">Search projects</span>
        <input type="search" value={query} onChange={(e) => set('q', e.target.value)} placeholder="Search by name or technology" className="w-full bg-transparent py-3 outline-none placeholder:text-soft" />
      </label>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {['All', ...categories].map((c) => (
          <button key={c} onClick={() => set('c', c)} aria-pressed={category === c} className="min-h-10 cursor-pointer border border-line px-3.5 text-sm transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-paper">
            {c} <span className="opacity-70">{c === 'All' ? others.length : others.filter((p) => p.category === c).length}</span>
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm text-soft" role="status">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</p>
      <ul className="mt-3 border-b border-line">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((p) => (
            <motion.li layout key={p.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group grid gap-3 border-t border-line py-8 transition-colors hover:bg-tint/50 md:grid-cols-12 md:gap-8 md:px-3">
              <div className="md:col-span-4">
                <h2 className="text-3xl transition-transform duration-300 group-hover:translate-x-1">{p.title}</h2>
                <p className="mt-2 text-sm italic text-soft">{p.category}</p>
              </div>
              <div className="md:col-span-6">
                <p>{p.description}</p>
                <p className="mt-2 text-sm text-soft">{p.stack.join('  ·  ')}</p>
                {p.status && <p className="mt-2 text-sm">Status: {p.status}</p>}
              </div>
              <div className="md:col-span-2 md:text-right"><External href={p.repo}>Repository</External></div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {shown.length === 0 && (
        <div className="py-14 text-center">
          <p className="font-serif text-3xl italic">Nothing here yet.</p>
          <p className="mt-2 text-soft">No project on this page matches. Some work in this area may be among the featured three.</p>
          <button className="btn-line mt-5 cursor-pointer" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
        </div>
      )}
    </section>
  )
}

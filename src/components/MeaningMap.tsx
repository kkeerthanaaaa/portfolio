import { motion } from 'framer-motion'
import { useState } from 'react'

/* Hand-placed illustration of retrieval: a query pulls its nearest ideas. Not a live model. */
const nodes = [
  { id: 'XLM-RoBERTa', x: 92, y: 74 },
  { id: 'IndicBERT', x: 196, y: 44 },
  { id: 'code-mixing', x: 92, y: 158 },
  { id: 'tree-sitter', x: 330, y: 84 },
  { id: 'FAISS', x: 398, y: 156 },
  { id: 'embeddings', x: 262, y: 150 },
  { id: 'citations', x: 368, y: 262 },
  { id: 'FastAPI', x: 118, y: 340 },
  { id: 'REST APIs', x: 250, y: 378 },
  { id: 'Tesseract', x: 374, y: 344 },
  { id: 'OCR', x: 70, y: 262 },
]
const queries = [
  { label: 'multilingual text', x: 160, y: 108, hits: ['XLM-RoBERTa', 'IndicBERT', 'code-mixing'] },
  { label: 'grounded answers', x: 328, y: 188, hits: ['FAISS', 'embeddings', 'citations', 'tree-sitter'] },
  { label: 'reliable backends', x: 224, y: 304, hits: ['FastAPI', 'REST APIs', 'Tesseract'] },
]

export default function MeaningMap() {
  const [active, setActive] = useState(0)
  const q = queries[active]
  return (
    <figure className="mx-auto w-full max-w-md">
      <svg viewBox="0 0 460 420" className="w-full" role="img" aria-label={`Illustration: the query "${q.label}" is linked to ${q.hits.join(', ')}`}>
        {[36, 72, 108].map((r) => (
          <motion.circle key={r} r={r} fill="none" stroke="var(--line)" initial={false} animate={{ cx: q.x, cy: q.y }} transition={{ type: 'spring', stiffness: 45, damping: 16 }} />
        ))}
        {nodes.map((n) => {
          const hit = q.hits.includes(n.id)
          return (
            <g key={n.id}>
              {hit && (
                <motion.line key={q.label} x1={q.x} y1={q.y} x2={n.x} y2={n.y} stroke="var(--accent)" strokeWidth="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
              )}
              <circle cx={n.x} cy={n.y} r={hit ? 4.5 : 3} fill="var(--accent)" opacity={hit ? 1 : 0.4} />
              <text x={n.x} y={n.y - 11} textAnchor="middle" fontSize="13" fill="var(--ink)" opacity={hit ? 1 : 0.5}>{n.id}</text>
            </g>
          )
        })}
        <motion.rect width="14" height="14" fill="#d8bfd8" stroke="#563c5c" initial={false} animate={{ x: q.x - 7, y: q.y - 7, rotate: 45 }} transition={{ type: 'spring', stiffness: 60, damping: 15 }} />
      </svg>
      <figcaption className="mt-2">
        <p className="mb-2 text-center font-serif text-lg italic text-soft">Retrieval, sketched. Choose a query.</p>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          {queries.map((item, i) => (
            <button key={item.label} onClick={() => setActive(i)} aria-pressed={active === i} className={`min-h-10 cursor-pointer border-b text-sm transition-colors ${active === i ? 'border-accent text-ink' : 'border-transparent text-soft hover:border-line'}`}>
              {item.label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  )
}

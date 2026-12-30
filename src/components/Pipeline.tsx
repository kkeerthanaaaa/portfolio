import { useState } from 'react'
import type { Featured } from '../data/projects'

/** Interactive preview of how a project works; stands in for screenshots. */
export default function Pipeline({ project }: { project: Featured }) {
  const [step, setStep] = useState(0)
  return (
    <div className="group relative overflow-hidden border border-line bg-tint/60 p-5 transition-shadow duration-500 hover:shadow-[0_18px_40px_-24px_rgb(62_43_66/0.45)] sm:p-7">
      <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-7 select-none font-serif text-[9rem] italic leading-none text-accent/10 transition-transform duration-700 group-hover:-translate-x-3 group-hover:scale-105">
        {project.title[0]}
      </span>
      <p className="mb-4 text-sm text-soft">How it works</p>
      <ol className="relative border-l border-line">
        {project.pipeline.map((s, i) => (
          <li key={s.label} className="relative pl-5">
            <span aria-hidden="true" className={`absolute -left-[5px] top-[1.05rem] size-[9px] rotate-45 border border-accent transition-colors ${step === i ? 'bg-accent' : 'bg-paper'}`} />
            <button onMouseEnter={() => setStep(i)} onFocus={() => setStep(i)} onClick={() => setStep(i)} aria-expanded={step === i} className="block w-full cursor-pointer py-1.5 text-left">
              <span className={`font-serif text-2xl transition-all duration-300 ${step === i ? 'italic text-ink' : 'text-soft'}`}>{s.label}</span>
              <span className={`grid transition-[grid-template-rows,opacity] duration-300 ${step === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <span className="overflow-hidden text-sm text-soft">{s.detail}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

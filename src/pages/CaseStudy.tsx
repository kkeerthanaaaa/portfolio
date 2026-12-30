import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Pipeline from '../components/Pipeline'
import { External, Text } from '../components/ui'
import { featured } from '../data/projects'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams()
  const index = featured.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const p = featured[index]
  const next = featured[(index + 1) % featured.length]
  const h = 'mb-4 text-3xl'

  return (
    <article className="wrap py-12 sm:py-16">
      <Link className="link" to="/" state={{ section: 'work' }}><ArrowLeft size={15} aria-hidden="true" /> Featured work</Link>
      <header className="mt-8 border-b border-line pb-10">
        <p className="font-serif text-xl italic text-soft">{p.kind}</p>
        <h1 className="mt-2 max-w-4xl text-[clamp(2.7rem,7vw,5rem)] tracking-tight">{p.title}</h1>
        <p className="mt-5 max-w-2xl text-lg">{p.summary}</p>
        <div className="mt-7 flex flex-wrap items-center gap-6">
          <External href={p.repo} className="btn-solid">View on GitHub</External>
          {p.demo && <External href={p.demo}>Live demo</External>}
        </div>
      </header>

      <div className="grid gap-12 py-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          <section><h2 className={h}>The problem</h2><p>{p.problem}</p></section>
          <section><h2 className={h}>My contribution</h2><p><Text>{p.contribution}</Text></p></section>
          <section>
            <h2 className={h}>Implementation</h2>
            <ul>{p.implementation.map((x) => <li key={x} className="border-t border-line py-3">{x}</li>)}</ul>
          </section>
          {p.metrics && (
            <section>
              <h2 className={h}>Results</h2>
              <ul className="flex flex-wrap gap-10">
                {p.metrics.map((m) => <li key={m.label} className="max-w-56"><span className="block font-serif text-5xl">{m.value}</span><span className="text-sm text-soft">{m.label}</span></li>)}
              </ul>
              <p className="mt-4 text-sm italic text-soft">{p.metricsNote}</p>
            </section>
          )}
          <section><h2 className={h}>Limitations</h2><ul className="list-disc space-y-2 pl-5">{p.limits.map((x) => <li key={x}>{x}</li>)}</ul></section>
        </div>
        <aside className="space-y-8 lg:col-span-5">
          <Pipeline project={p} />
          <div><h2 className="mb-2 text-2xl">Technologies</h2><p className="text-soft">{p.stack.join('  ·  ')}</p></div>
        </aside>
      </div>

      <Link to={`/projects/${next.slug}`} className="group flex items-center justify-between gap-4 border-t border-line pt-8">
        <span><span className="block text-sm text-soft">Next project</span><span className="font-serif text-3xl italic sm:text-4xl">{next.title}</span></span>
        <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-2" aria-hidden="true" />
      </Link>
    </article>
  )
}

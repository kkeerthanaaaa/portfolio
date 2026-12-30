import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Mail, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Art from '../components/Art'
import Greetings from '../components/Greetings'
import ContactForm from '../components/ContactForm'
import MeaningMap from '../components/MeaningMap'
import Pipeline from '../components/Pipeline'
import { External, GitHubIcon, LinkedInIcon, Reveal, ResumeButton, Text } from '../components/ui'
import { featured, type Featured } from '../data/projects'
import { certifications, experience, profile, skills } from '../data/site'

const goTo = (id: string) => document.getElementById(id)?.scrollIntoView()

function ProjectRow({ p, i }: { p: Featured; i: number }) {
  const [open, setOpen] = useState(false)
  return (
    <article className={`group/project py-16 lg:py-24 ${i === 1 ? 'dark bg-[#3e2b42] text-ink' : ''}`}>
      <Reveal className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
          <p aria-hidden="true" className="font-serif text-8xl italic leading-none text-thistle sm:text-9xl">{['i.', 'ii.', 'iii.'][i]}</p>
          <p className="mb-2 mt-4 font-serif text-lg italic text-soft">{p.kind}</p>
          <h3 className="text-[clamp(2rem,4.5vw,3.25rem)]">
            <Link to={`/projects/${p.slug}`} className="decoration-thistle decoration-1 underline-offset-8 hover:underline">{p.title}</Link>
          </h3>
          <p className="mt-4 max-w-xl text-lg">{p.summary}</p>
          <p className="mt-5 text-sm text-soft"><span className="sr-only">Technologies: </span>{p.stack.join('  ·  ')}</p>
          <dl className="mt-6 space-y-4 border-l border-thistle pl-5 text-[0.95rem]">
            <div><dt className="font-medium">My contribution</dt><dd className="text-soft"><Text>{p.contribution}</Text></dd></div>
            <div><dt className="font-medium">Key implementation</dt><dd className="text-soft">{p.implementation[1]}</dd></div>
          </dl>
          {p.metrics && (
            <div className="mt-6">
              <ul className="flex flex-wrap gap-x-10 gap-y-3">
                {p.metrics.map((m) => (
                  <li key={m.label} className="max-w-52"><span className="block font-serif text-4xl">{m.value}</span><span className="text-sm text-soft">{m.label}</span></li>
                ))}
              </ul>
              <p className="mt-2 max-w-lg text-sm italic text-soft">{p.metricsNote}</p>
            </div>
          )}
          <div id={`more-${p.slug}`} hidden={!open} className="mt-6 text-[0.95rem]">
            <ul className="list-disc space-y-1.5 pl-5">{p.implementation.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link className="btn-solid" to={`/projects/${p.slug}`}>Case study <ArrowRight size={15} aria-hidden="true" /></Link>
            <External href={p.repo}>GitHub</External>
            {p.demo && <External href={p.demo}>Live demo</External>}
            <button className="link cursor-pointer" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={`more-${p.slug}`}>
              <Plus size={14} className={`transition-transform ${open ? 'rotate-45' : ''}`} aria-hidden="true" /> {open ? 'Less' : 'More detail'}
            </button>
          </div>
        </div>
        <div className={`space-y-6 self-center lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
          <div className="text-accent"><Art slug={p.slug} /></div>
          <Pipeline project={p} />
        </div>
      </Reveal>
    </article>
  )
}

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:py-10">
        <motion.div className="lg:col-span-7" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.1 } } }}>
          {[
            <p key="a" className="font-serif text-2xl italic text-soft sm:text-3xl">Hello, I’m Keerthana K.</p>,
            <h1 key="b" className="mt-4 text-[clamp(2.75rem,6.6vw,5.1rem)] tracking-tight">I build <em className="underline decoration-thistle decoration-[0.08em] underline-offset-[0.12em] text-accent">intelligent systems</em> that solve <span className="whitespace-nowrap">real-world</span> problems.</h1>,
            <p key="c" className="mt-6 max-w-xl text-base font-medium">{profile.role}</p>,
            <p key="d" className="mt-2 text-sm text-soft">B.Tech AI &amp; ML, Alliance University, 2024–2028 · CGPA 8.9/10 · {profile.location}</p>,
            <div key="e" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button className="btn-solid cursor-pointer" onClick={() => goTo('work')}>Explore Projects <ArrowDown size={16} aria-hidden="true" /></button>
              <ResumeButton />
            </div>,
            <div key="f" className="mt-6 flex gap-7">
              <External href={profile.github}><GitHubIcon /> GitHub</External>
              <External href={profile.linkedin}><LinkedInIcon /> LinkedIn</External>
            </div>,
          ].map((el, i) => (
            <motion.div key={i} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{el}</motion.div>
          ))}
        </motion.div>
        <div className="lg:col-span-5"><MeaningMap /></div>
      </section>

      <Greetings />

      <section id="about" className="border-y border-line bg-tint/50 py-20 lg:py-28">
        <Reveal className="wrap grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h2">About <em>me</em></h2>
            {profile.photoFile && <img src={`${import.meta.env.BASE_URL}${profile.photoFile}`} alt="Keerthana K." loading="lazy" className="mt-8 aspect-[4/5] w-56 rounded-t-full border border-line object-cover" />}
          </div>
          <div className="space-y-5 lg:col-span-8">
            <p className="font-serif text-2xl leading-snug sm:text-3xl">I’m an AI &amp; Machine Learning undergraduate at Alliance University in Bengaluru, and I like taking a model all the way to something a person can use.</p>
            <p>Much of my work sits where language meets retrieval: sentiment and emotion in Indian regional languages, and LLM applications that answer from documents, databases or a codebase, with their sources in view.</p>
            <p>The backend is part of the problem for me. I build APIs, data models and access control around the intelligent parts, and try to be clear about what a system can’t do yet.</p>
            <p>I’m interested in research and postgraduate study, particularly applied NLP and multilingual AI, alongside internship and placement opportunities in AI and software engineering.</p>
          </div>
        </Reveal>
      </section>

      <section id="work" className="pt-20 lg:pt-28">
        <Reveal className="wrap">
          <h2 className="h2">Featured <em>work</em></h2>
          <p className="mt-3 max-w-lg text-soft">Three projects, three chapters. Select a step in any diagram to see how the system fits together.</p>
        </Reveal>
        {featured.map((p, i) => <ProjectRow key={p.slug} p={p} i={i} />)}
        <div className="wrap border-b border-line py-10 text-center">
          <Link to="/projects" className="group inline-flex items-center gap-4 font-serif text-4xl italic sm:text-5xl">
            View All Projects <ArrowRight className="transition-transform group-hover:translate-x-3" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="skills" className="wrap py-20 lg:py-28">
        <Reveal><h2 className="h2 mb-10">Technical <em>skills</em></h2></Reveal>
        <dl>
          {skills.map((s) => (
            <Reveal key={s.group} className="group grid gap-2 border-t border-line py-6 md:grid-cols-12">
              <dt className="font-serif text-2xl italic text-soft transition-colors group-hover:text-ink md:col-span-4">{s.group}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1 text-lg md:col-span-8">{s.items.map((x) => <span key={x}>{x}</span>)}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section id="experience" className="border-y border-line bg-tint/50 py-20 lg:py-28">
        <div className="wrap">
          <Reveal><h2 className="h2 mb-10">Experience</h2></Reveal>
          {experience.map((e) => (
            <Reveal key={e.role} className="grid gap-3 border-t border-line py-8 md:grid-cols-12">
              <p className="font-serif text-xl italic text-soft md:col-span-4">{e.period}</p>
              <div className="md:col-span-8">
                <h3 className="text-3xl">{e.role}</h3>
                <p className="mt-1 text-soft">{e.org}</p>
                <ul className="mt-4 space-y-2">{e.points.map((x) => <li key={x}><Text>{x}</Text></li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="education" className="wrap py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="h2 mb-8">Education</h2>
            <p className="font-serif text-xl italic text-soft">2024 – 2028</p>
            <h3 className="mt-2 text-3xl">B.Tech, Artificial Intelligence &amp; Machine Learning</h3>
            <p className="mt-3">Alliance University</p>
            <p className="mt-6 font-serif text-6xl">8.9<span className="text-2xl text-soft"> / 10 CGPA</span></p>
          </Reveal>
          <Reveal className="lg:col-span-7">
            <h2 className="h2 mb-8"><em>Certifications</em></h2>
            <ul>
              {certifications.map((c) => (
                <li key={c.issuer + c.name} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-3.5">
                  <span className="font-serif text-lg italic text-soft">{c.issuer}</span><span>{c.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="border-t border-line bg-tint/50 py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="text-[clamp(2.8rem,6.5vw,5rem)] tracking-tight">Have an interesting problem <em>to solve?</em></h2>
            <a href={`mailto:${profile.email}`} className="mt-8 inline-flex items-center gap-3 break-all font-serif text-2xl underline decoration-thistle underline-offset-8 hover:decoration-accent sm:text-3xl">
              <Mail size={22} className="shrink-0" aria-hidden="true" />{profile.email}
            </a>
            <div className="mt-8 flex flex-wrap gap-7">
              <External href={profile.linkedin}><LinkedInIcon /> LinkedIn</External>
              <External href={profile.github}><GitHubIcon /> GitHub</External>
              <External href={profile.leetcode}>LeetCode</External>
            </div>
            <div className="mt-8"><ResumeButton /></div>
          </Reveal>
          <Reveal className="lg:col-span-6"><ContactForm /></Reveal>
        </div>
      </section>
    </>
  )
}

import { projects, links } from '../data/profile'
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Github,
  ArrowRight,
} from 'lucide-react'
import Section, { Tags } from './Section'
const flows = {
  Jarvis: ['Audio', 'Whisper', 'Qwen 2.5', 'Speech'],
  'AI Risk Manager': ['Payment', 'Features', 'XGBoost', 'Risk score'],
  FauxHate: ['Text', 'Tokens', 'XLM-R', '4 heads'],
  ResPlan: ['Plot size', 'Rooms', 'Validation', 'Layout'],
}
const labels = {
  live: 'Live demo',
  study: 'Case study',
  github: 'GitHub',
  huggingface: 'Model',
}
function Repository({ p }) {
  const stages = flows[p.title]
  return (
    <article className="panel repo">
      <div className="between">
        <h3>
          <BookOpen />
          {p.title}
        </h3>
        <small>{p.category}</small>
      </div>
      <p>{p.description}</p>
      {stages && (
        <div className="pipeline" aria-label="Architecture">
          {stages.map((s, i) => (
            <span key={s}>
              {i > 0 && <ArrowRight />}
              {s}
            </span>
          ))}
        </div>
      )}
      <Tags items={p.tech} />
      <details>
        <summary>
          Engineering notes <ChevronDown />
        </summary>
        <ul>
          {p.highlights.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </details>
      <div className="row refs">
        {Object.entries(p.links)
          .filter(([, url]) => url !== '#')
          .map(([k, url]) => (
            <a key={k} href={url}>
              {labels[k]}
              <ArrowUpRight />
            </a>
          ))}
        {p.links.github === '#' && <small>No public repository listed</small>}
      </div>
    </article>
  )
}
export default function Projects() {
  return (
    <Section
      id="projects"
      n="01"
      title="Selected projects"
      action={
        <a href={links.github + '?tab=repositories'}>
          <Github />
          All repositories <ArrowUpRight />
        </a>
      }
    >
      <div className="grid">
        {[2, 0, 1, 4].map((i) => (
          <Repository key={i} p={projects[i]} />
        ))}
      </div>
      <details className="extra">
        <summary>
          SmartInspect-AI · Hackathon project <ChevronDown />
        </summary>
        <Repository p={projects[3]} />
      </details>
    </Section>
  )
}

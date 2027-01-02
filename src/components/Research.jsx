import { research as r, projects } from '../data/profile'
import Section from './Section'
export default function Research() {
  return (
    <Section id="research" n="02" title="Research & publications">
      <div className="split paper">
        <div>
          <small>Multilingual NLP · Research project</small>
          <h3>{r.title}</h3>
          <p>
            Daksh Sharma · Supervised by {r.supervisor}
            <br />
            {r.org}
          </p>
          <p>
            How does class imbalance affect detection of false claims in
            mixed-language text? I compared word embeddings and transformer
            models, then augmented the dataset from 21,011 to 24,963 comments.
            Fake detection F1 rose from about 0.67 to 0.92. Severity remained
            the hardest task.
          </p>
          <p>Research project · No publication listed</p>
          <div className="row">
            <a href={projects[2].links.github}>Source code ↗</a>
            <a href={projects[2].links.huggingface}>Model weights ↗</a>
          </div>
        </div>
        <div className="panel report">
          <small>Reported evaluation · F1</small>
          {r.results.map(({ label, f1 }) => (
            <div className="result" key={label}>
              <div className="between">
                {label}
                <strong>{f1.toFixed(2)}</strong>
              </div>
              <div className="track">
                <div style={{ width: f1 * 100 + '%' }} />
              </div>
            </div>
          ))}
          <small>{r.split}</small>
        </div>
      </div>
    </Section>
  )
}

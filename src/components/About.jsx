import { education, achievements, leadership, links } from '../data/profile'
import Section from './Section'
export default function About() {
  return (
    <Section id="about" title="About" n="05">
      <div className="split">
        <div>
          <h3>From experiments to applications</h3>
          <p>
            I’m a computer science undergraduate at NIT Srinagar. My work starts
            with a question I can test. How long should a voice assistant wait
            through a pause? What happens to a classifier when the rare examples
            become more common?
          </p>
          <p>
            I use Python for experiments and inference, then build APIs and
            React interfaces so people can try the results.
          </p>
        </div>
        <div id="education">
          <h3>Education</h3>
          {education.map((e) => (
            <p key={e.title}>
              <strong>{e.title}</strong>
              <br />
              {e.place}
              <br />
              {e.period} {e.detail}
            </p>
          ))}
        </div>
      </div>
      <div id="achievements">
        <h3>Achievements</h3>
        <p>
          {achievements[0].items
            .slice(0, 3)
            .map((x) => x.label + ' · ' + x.value)
            .join('　 /　 ')}{' '}
        </p>
        <p>
          Led SmartInspect-AI through the college shortlist for Smart India
          Hackathon 2026.
        </p>
      </div>
      <div id="leadership">
        <h3>Leadership & community</h3>
        <p>
          As a student executive with the NIT Srinagar Business Club, I helped
          organize FinTech Fusion and Case Clash. I also participate in the
          Technology Club and started{' '}
          <a href={links.firstdraft}>FirstDraft ↗</a>, a digital product
          venture.
        </p>
        <details>
          <summary>Campus activities</summary>
          <ul>
            {leadership[0].bullets.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </details>
      </div>
    </Section>
  )
}

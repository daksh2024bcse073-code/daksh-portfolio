import { internships } from '../data/profile'
import Section, { Tags } from './Section'
export default function Internships() {
  return (
    <Section n="03" title="Experience" id="internships">
      {internships
        .filter((v) => v.show)
        .reverse()
        .map((x) => (
          <div key={x.org} className="entry">
            <small>{x.period}</small>
            <div>
              <h3>{x.role}</h3>
              <strong>{x.org}</strong>
              <p>{x.points.join(' ')}</p>
              <Tags items={x.tags} />
            </div>
          </div>
        ))}
    </Section>
  )
}

import { skills } from '../data/profile'
import Section, { Tags } from './Section'
const groups = [
  ['Programming languages', skills[0].items],
  [
    'Machine learning & deep learning',
    ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost'],
  ],
  ['Natural language processing', skills[5].items.slice(4)],
  ['Data science & analytics', skills[4].items.slice(0, 3)],
  ['Backend engineering', skills[2].items],
  ['Frontend engineering', skills[1].items],
  ['Databases', [...skills[3].items, 'SQLite']],
  ['DevOps & infrastructure', ['Docker', 'Linux', 'GitHub Actions']],
  [
    'Developer tools',
    ['Git', 'GitHub', 'VS Code', 'Google Colab', 'LaTeX', 'n8n'],
  ],
]
export default function Skills() {
  return (
    <Section id="skills" title="Technical stack" n="04">
      {groups.map(([label, items]) => (
        <div className="skill" key={label}>
          <strong>{label}</strong>
          <Tags items={items} />
        </div>
      ))}
    </Section>
  )
}

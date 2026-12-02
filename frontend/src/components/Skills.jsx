import { portfolio } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'

function Skills() {
  return (
    <section className="skills section-shell section-space" id="skills">
      <div className="skills-intro">
        <SectionHeading
          eyebrow="What I bring"
          title="Good work takes a good mix."
          description="I enjoy moving between the details and the bigger picture—always learning, always building."
        />
      </div>
      <div className="skill-groups">
        {portfolio.skills.map((group, index) => (
          <div className="skill-group" key={group.name}>
            <div className="skill-group-heading">
              <span className="skill-index">0{index + 1}</span>
              <h3>{group.name}</h3>
            </div>
            <ul className="skill-list">
              {group.items.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

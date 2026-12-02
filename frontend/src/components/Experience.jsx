import { portfolio } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'

function Experience() {
  if (!portfolio.experience.length) return null

  return (
    <section className="experience section-shell section-space" id="experience">
      <div className="experience-heading">
        <SectionHeading
          eyebrow="The path so far"
          title="Experience & learning."
        />
      </div>
      <div className="experience-list">
        {portfolio.experience.map((item) => (
          <article className="experience-item" key={`${item.company}-${item.period}`}>
            <div>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
            </div>
            <p className="experience-description">{item.description}</p>
            <span className="experience-period">{item.period}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience

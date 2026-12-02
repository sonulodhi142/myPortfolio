import { portfolio } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'

function About() {
  return (
    <section className="about section-shell section-space" id="about">
      <div className="about-note">
        <span className="note-number">01</span>
        <span className="note-line" />
        <span className="note-caption">A little about me</span>
      </div>
      <div className="about-content">
        <SectionHeading eyebrow="The person behind the pixels" title={portfolio.aboutTitle} />
        <div className="about-copy">
          <p>{portfolio.about}</p>
          {portfolio.location && (
            <p className="about-location">
              <span aria-hidden="true">⌖</span> Currently based in {portfolio.location}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default About

import { portfolio } from '../data/portfolio.js'
import ArrowIcon from './ArrowIcon.jsx'

function Contact() {
  return (
    <section className="contact section-shell section-space" id="contact">
      <div className="contact-card">
        <div className="contact-decoration" aria-hidden="true">✳</div>
        <p className="eyebrow">Have a good one in mind?</p>
        <h2>Let&apos;s make<br />something <span>meaningful.</span></h2>
        <p className="contact-copy">
          Have a project, a question, or just want to say hello? Give me a call.
        </p>
        <a className="button button-light" href={`tel:${portfolio.phone}`}>
          Call {portfolio.phone} <ArrowIcon diagonal />
        </a>
        <div className="social-links">
          {portfolio.socials.map((social) => (
            <a href={social.url} key={social.name} target="_blank" rel="noreferrer">
              {social.name} <ArrowIcon diagonal />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact

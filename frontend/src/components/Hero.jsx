import { portfolio } from '../data/portfolio.js'
import ArrowIcon from './ArrowIcon.jsx'

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />
          {portfolio.role}
        </p>
        <h1>
          Building digital
          <br />
          things with <span className="highlight">purpose.</span>
        </h1>
        <p className="hero-description">{portfolio.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowIcon />
          </a>
          <a className="text-link" href={`tel:${portfolio.phone}`}>
            Call me <ArrowIcon diagonal />
          </a>
        </div>
        {(portfolio.location || portfolio.availability) && (
          <div className="hero-meta">
            {portfolio.location && <span>{portfolio.location}</span>}
            {portfolio.location && portfolio.availability && <span className="meta-divider" />}
            {portfolio.availability && <span>{portfolio.availability}</span>}
          </div>
        )}
      </div>

      <div className="hero-art" aria-label="Creative workspace illustration">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-sun" />
        <div className="art-window">
          <div className="window-bar">
            <span />
            <span />
            <span />
            <i>studio.jsx</i>
          </div>
          <div className="window-content">
            <span className="code-line muted">&lt;Design /&gt;</span>
            <span className="code-line">
              <i>const</i> idea = <b>&quot;make it matter&quot;</b>
            </span>
            <span className="code-line indent">
              <i>return</i> &lt;SomethingGreat /&gt;
            </span>
            <span className="code-cursor" />
          </div>
        </div>
        <div className="art-label label-top">Curiosity first</div>
        <div className="art-label label-bottom">Crafted with care</div>
        <div className="art-sparkle sparkle-one">✳</div>
        <div className="art-sparkle sparkle-two">✳</div>
      </div>
      <a className="scroll-cue" href="#about">
        <span /> Scroll to explore
      </a>
    </section>
  )
}

export default Hero

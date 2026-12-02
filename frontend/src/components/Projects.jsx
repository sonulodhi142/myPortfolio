import { useState } from 'react'
import { portfolio } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.jsx'
import SectionHeading from './SectionHeading.jsx'

function Projects() {
  const categories = ['All', ...new Set(portfolio.projects.map((project) => project.category))]
  const [activeCategory, setActiveCategory] = useState('All')
  const projects = portfolio.projects.filter(
    (project) => activeCategory === 'All' || project.category === activeCategory,
  )

  return (
    <section className="projects section-space" id="projects">
      <div className="section-shell">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title="A few things I’ve made."
            description="A selection of ideas turned into thoughtful digital experiences."
          />
          <span className="project-count">
            {String(portfolio.projects.length).padStart(2, '0')} projects
          </span>
        </div>
        <div className="project-filters" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              className={activeCategory === category ? 'filter-button is-active' : 'filter-button'}
              type="button"
              aria-pressed={activeCategory === category}
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  )
}

export default Projects

import ArrowIcon from './ArrowIcon.jsx'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art project-art--${project.theme}`}>
        <div className="project-art-top">
          <span className="project-art-mark">{project.mark}</span>
          <span className="project-art-dots">•••</span>
        </div>
        <div className="project-art-display">
          <span className="display-label">{project.artLabel}</span>
          <strong>{project.artValue}</strong>
          <div className="display-bars" aria-hidden="true">
            {project.bars.map((height, index) => (
              <i key={`${project.id}-bar-${index}`} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
        <span className="project-index">{project.number}</span>
      </div>
      <div className="project-info">
        <div className="project-title-row">
          <div>
            <p className="project-category">{project.category}</p>
            <h3>{project.name}</h3>
          </div>
          {project.url ? (
            <a
              className="project-link"
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.name}`}
            >
              <ArrowIcon diagonal />
            </a>
          ) : (
            <span className="project-link project-link-muted" aria-hidden="true">
              <ArrowIcon diagonal />
            </span>
          )}
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="tag-list" aria-label="Project topics">
          {project.technology.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>
  )
}

export default ProjectCard

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <img src={project.image} alt={project.title} />

      <div className="project-content">
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-tags">
          {project.tech.map((item, index) => (
            <span key={index} className="tag">
              {item}
            </span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.demo}>Live Demo</a>
          <a href={project.github}>GitHub</a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
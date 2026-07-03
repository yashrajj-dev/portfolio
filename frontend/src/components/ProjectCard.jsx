import useReveal from '../hooks/useReveal';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  const ref = useReveal();

  return (
    <article ref={ref} className="project-card glass reveal">
      <div className="project-card__image-wrap">
        <img src={project.image} alt={project.title} loading="lazy" className="project-card__image" />
        {project.featured && <span className="project-card__badge">Featured</span>}
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__tags">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="project-card__links">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Code
          </a>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Live demo
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;

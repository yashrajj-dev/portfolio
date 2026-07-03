import { useMemo, useState } from 'react';
import useFetch from '../hooks/useFetch';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import './Projects.css';

const Projects = () => {
  const { data: projects, loading, error, refetch } = useFetch('/projects');
  const [activeTag, setActiveTag] = useState('All');

  const tags = useMemo(() => {
    if (!projects) return ['All'];
    const unique = new Set();
    projects.forEach((p) => p.tags.forEach((t) => unique.add(t)));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(() => {
    if (!projects) return [];
    if (activeTag === 'All') return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [projects, activeTag]);

  return (
    <div className="page projects">
      <div className="container">
        <SectionTitle
          eyebrow="Portfolio"
          title="All projects"
          subtitle="Everything from client work to weekend builds. Filter by technology to browse."
        />

        {loading && <Loader label="Loading projects" />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {projects && (
          <>
            <div className="projects__filters">
              {tags.map((tag) => (
                <button
                  key={tag}
                  className={`projects__filter ${activeTag === tag ? 'projects__filter--active' : ''}`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <ErrorMessage message="No projects match this filter yet." />
            ) : (
              <div className="projects__grid">
                {filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Projects;

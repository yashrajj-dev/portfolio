import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useReveal from '../hooks/useReveal';
import TypingText from '../components/TypingText';
import SocialIcons from '../components/SocialIcons';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import './Home.css';

const Home = () => {
  const { data: profile, loading: profileLoading, error: profileError, refetch: refetchProfile } = useFetch('/profile');
  const { data: social } = useFetch('/social');
  const { data: projects, loading: projectsLoading, error: projectsError, refetch: refetchProjects } = useFetch('/projects');

  const aboutRef = useReveal();
  const featured = projects ? projects.filter((p) => p.featured).slice(0, 3) : [];

  return (
    <div className="page home">
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="container hero__inner">
          {profileLoading && <Loader label="Loading profile" />}
          {profileError && <ErrorMessage message={profileError} onRetry={refetchProfile} />}

          {profile && (
            <>
              <p className="eyebrow">Welcome to my portfolio</p>
              <h1 className="hero__title">
                Hi, I'm <span className="gradient-text">{profile.name}</span>
              </h1>
              <h2 className="hero__role">
                <TypingText words={profile.typingRoles} />
              </h2>
              <p className="hero__tagline">{profile.tagline}</p>

              <div className="hero__actions">
                <Link to="/projects" className="btn btn-primary">
                  View my work
                </Link>
                <a href={profile.resumeUrl} download className="btn btn-ghost">
                  Download resume
                </a>
              </div>

              {social && <SocialIcons social={social} />}
            </>
          )}
        </div>

        <div className="hero__glow hero__glow--one" aria-hidden="true" />
        <div className="hero__glow hero__glow--two" aria-hidden="true" />
      </section>

      {/* ---------- About preview ---------- */}
      {profile && (
        <section className="home-about">
          <div className="container">
            <div ref={aboutRef} className="home-about__card glass-strong reveal">
              <div className="home-about__avatar-wrap">
                <img src={profile.avatar} alt={profile.name} className="home-about__avatar" />
              </div>
              <div>
                <p className="eyebrow">About me</p>
                <h2 className="section-title">A quick introduction</h2>
                <p className="home-about__bio">{profile.bio}</p>
                <Link to="/about" className="btn btn-ghost">
                  More about me
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Featured projects ---------- */}
      <section className="home-projects">
        <div className="container">
          <SectionTitle
            eyebrow="Selected work"
            title="Featured projects"
            subtitle="A few things I've recently built, end to end — from API to interface."
          />

          {projectsLoading && <Loader label="Loading projects" />}
          {projectsError && <ErrorMessage message={projectsError} onRetry={refetchProjects} />}

          {featured.length > 0 && (
            <div className="home-projects__grid">
              {featured.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}

          <div className="home-projects__cta">
            <Link to="/projects" className="btn btn-primary">
              See all projects
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Contact CTA ---------- */}
      <section className="home-cta">
        <div className="container">
          <div className="home-cta__card glass-strong">
            <h2 className="section-title">Have a project in mind?</h2>
            <p className="section-subtitle" style={{ margin: '0 auto 28px' }}>
              I'm currently open to freelance work and full-time roles. Let's talk about what you're building.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

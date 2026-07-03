import useFetch from '../hooks/useFetch';
import useReveal from '../hooks/useReveal';
import SectionTitle from '../components/SectionTitle';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import './About.css';

const FACTS = [
  { label: 'Years of experience', key: 'yearsOfExperience', suffix: '+' },
  { label: 'Based in', valueKey: 'location' },
  { label: 'Open to', value: 'Freelance & full-time' }
];

const About = () => {
  const { data: profile, loading, error, refetch } = useFetch('/profile');
  const contentRef = useReveal();

  return (
    <div className="page about">
      <div className="container">
        <SectionTitle
          eyebrow="About me"
          title="A bit more about how I work"
          subtitle="The short version: I like clear problems, clean solutions, and shipping things that actually get used."
        />

        {loading && <Loader label="Loading profile" />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {profile && (
          <div ref={contentRef} className="about__grid reveal">
            <div className="about__image-wrap glass">
              <img src={profile.avatar} alt={profile.name} />
            </div>

            <div className="about__content">
              <p className="about__bio">{profile.bio}</p>

              <div className="about__facts">
                <div className="about__fact glass">
                  <span className="about__fact-value">{profile.yearsOfExperience}+</span>
                  <span className="about__fact-label">Years of experience</span>
                </div>
                <div className="about__fact glass">
                  <span className="about__fact-value">{profile.location.split(',')[0]}</span>
                  <span className="about__fact-label">Based in</span>
                </div>
                <div className="about__fact glass">
                  <span className="about__fact-value">Open</span>
                  <span className="about__fact-label">Freelance &amp; full-time</span>
                </div>
              </div>

              <div className="about__contact-info">
                <div>
                  <span className="about__contact-label">Email</span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <div>
                  <span className="about__contact-label">Phone</span>
                  <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                </div>
              </div>

              <a href={profile.resumeUrl} download className="btn btn-primary">
                Download resume
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;

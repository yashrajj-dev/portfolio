import useFetch from '../hooks/useFetch';
import useReveal from '../hooks/useReveal';
import SectionTitle from '../components/SectionTitle';
import SkillBar from '../components/SkillBar';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import './Skills.css';

const CategoryBlock = ({ category }) => {
  const ref = useReveal();
  return (
    <div ref={ref} className="skills__category glass reveal">
      <h3 className="skills__category-title">{category.name}</h3>
      {category.skills.map((skill) => (
        <SkillBar key={skill.name} name={skill.name} level={skill.level} />
      ))}
    </div>
  );
};

const Skills = () => {
  const { data: skills, loading, error, refetch } = useFetch('/skills');

  return (
    <div className="page skills">
      <div className="container">
        <SectionTitle
          eyebrow="What I work with"
          title="Skills & tools"
          subtitle="A breakdown of the technologies I use most, grouped by where they sit in the stack."
        />

        {loading && <Loader label="Loading skills" />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {skills && (
          <div className="skills__grid">
            {skills.categories.map((category) => (
              <CategoryBlock key={category.name} category={category} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;

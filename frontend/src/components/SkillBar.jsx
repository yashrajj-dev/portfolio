import { useEffect, useState } from 'react';
import useReveal from '../hooks/useReveal';
import './SkillBar.css';

const SkillBar = ({ name, level }) => {
  const ref = useReveal();
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Small delay so the fill animates after the reveal fade-in starts
        setTimeout(() => setWidth(level), 150);
        observer.unobserve(node);
      }
    }, { threshold: 0.4 });

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  return (
    <div ref={ref} className="skill-bar reveal">
      <div className="skill-bar__head">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <div className="skill-bar__fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
};

export default SkillBar;

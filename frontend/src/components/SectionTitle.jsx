import './SectionTitle.css';

const SectionTitle = ({ eyebrow, title, subtitle, align = 'left' }) => {
  return (
    <div className={`section-head-block section-head-block--${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;

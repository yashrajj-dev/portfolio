import useReveal from '../hooks/useReveal';
import './CertificateCard.css';

const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const CertificateCard = ({ certificate }) => {
  const ref = useReveal();

  return (
    <a
      ref={ref}
      href={certificate.credentialUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="certificate-card glass reveal"
    >
      <div className="certificate-card__image-wrap">
        <img src={certificate.image} alt={certificate.title} loading="lazy" />
      </div>
      <div className="certificate-card__body">
        <h3 className="certificate-card__title">{certificate.title}</h3>
        <p className="certificate-card__issuer">{certificate.issuer}</p>
        <p className="certificate-card__date">{formatDate(certificate.date)}</p>
      </div>
    </a>
  );
};

export default CertificateCard;

import useFetch from '../hooks/useFetch';
import SectionTitle from '../components/SectionTitle';
import CertificateCard from '../components/CertificateCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import './Certificates.css';

const Certificates = () => {
  const { data: certificates, loading, error, refetch } = useFetch('/certificates');

  return (
    <div className="page certificates">
      <div className="container">
        <SectionTitle
          eyebrow="Credentials"
          title="Certificates"
          subtitle="Courses and certifications I've completed along the way. Click any card to view the credential."
        />

        {loading && <Loader label="Loading certificates" />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {certificates && (
          <div className="certificates__grid">
            {certificates.map((cert) => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Certificates;

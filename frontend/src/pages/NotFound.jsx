import { Link } from 'react-router-dom';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="page not-found">
      <div className="container not-found__inner">
        <span className="not-found__code gradient-text">404</span>
        <h1 className="not-found__title">This page took a wrong turn</h1>
        <p className="not-found__desc">
          The page you're looking for doesn't exist, or may have moved. Let's get you back on track.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

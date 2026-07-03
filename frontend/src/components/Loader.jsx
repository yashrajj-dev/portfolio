import './Loader.css';

/**
 * Full-section loading spinner. `fullScreen` centers it in the viewport
 * (used for the initial app load); otherwise it fills its parent container.
 */
const Loader = ({ label = 'Loading', fullScreen = false }) => {
  return (
    <div className={`loader ${fullScreen ? 'loader--fullscreen' : ''}`} role="status" aria-live="polite">
      <span className="loader__ring" />
      <span className="loader__label">{label}</span>
    </div>
  );
};

export default Loader;

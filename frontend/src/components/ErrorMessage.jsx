import './ErrorMessage.css';

/**
 * Shown when a data fetch fails. Provides a retry action so the user
 * isn't stuck looking at a dead section.
 */
const ErrorMessage = ({ message = 'Something went wrong.', onRetry }) => {
  return (
    <div className="error-message glass">
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-ghost" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

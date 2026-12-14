import { Link } from 'react-router-dom';

export function Loader() {
  return <div className="page-loader" role="status" aria-label="Loading"><span /></div>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-page">
      <h1>Can&apos;t load the site</h1>
      <p className="muted">{message || 'The server is not responding.'} Make sure the backend is running.</p>
      {onRetry && <button className="btn btn--primary" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function NotFoundState({ text = "This page doesn't exist." }) {
  return (
    <div className="state-page">
      <h1 className="big-404">404</h1>
      <p className="muted">{text}</p>
      <Link to="/" className="btn btn--primary">Back to home</Link>
    </div>
  );
}

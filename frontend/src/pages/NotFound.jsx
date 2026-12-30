import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';

export default function NotFound() {
  return (
    <div className="cb-card p-5 text-center mx-auto my-4" style={{ maxWidth: 520 }}>
      <h1 className="display-5 fw-bold mb-2">404</h1>
      <h2 className="h5 mb-2">Page not found</h2>
      <p className="text-muted small mb-4">
        The page you requested does not exist or may have been moved.
      </p>
      <Button as={Link} to="/" variant="primary">
        Back to home
      </Button>
    </div>
  );
}

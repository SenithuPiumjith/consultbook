import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';

export default function Unauthorized() {
  return (
    <div className="cb-card p-5 text-center mx-auto my-4" style={{ maxWidth: 520 }}>
      <h1 className="h3 fw-bold mb-2">Access denied</h1>
      <p className="text-muted small mb-4">
        You do not have permission to view this page with your current account role.
      </p>
      <div className="d-flex justify-content-center gap-2">
        <Button as={Link} to="/login" variant="primary">
          Log in
        </Button>
        <Button as={Link} to="/" variant="outline-secondary">
          Home
        </Button>
      </div>
    </div>
  );
}

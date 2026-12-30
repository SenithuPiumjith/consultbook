import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function EmptyState({ title = 'Nothing to show yet', message, actionLabel, actionTo }) {
  return (
    <div className="cb-surface p-4 text-center">
      <h3 className="h6 fw-semibold mb-1">{title}</h3>
      {message && <p className="text-muted small mb-3">{message}</p>}
      {actionLabel && actionTo && (
        <Button as={Link} to={actionTo} variant="primary" size="sm">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

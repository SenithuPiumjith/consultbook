import { Spinner } from 'react-bootstrap';

export default function PageSpinner({ label = 'Loading...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-muted">
      <Spinner animation="border" role="status" variant="primary" className="mb-2" />
      <span className="small">{label}</span>
    </div>
  );
}

import { useParams, Link } from 'react-router-dom';
import { Card, Button } from 'react-bootstrap';

export default function BookingFormPage() {
  const { slotId } = useParams();

  return (
    <Card className="cb-card p-4" style={{ maxWidth: 640 }}>
      <h1 className="h4 fw-bold mb-2">Book a Consultation</h1>
      <p className="text-muted small mb-3">
        Placeholder route for slot <code>{slotId}</code>. The full booking request form (reason
        10–300 chars with counter and conflict handling) is scheduled for Day 04.
      </p>
      <div>
        <Button as={Link} to="/lecturers" variant="outline-secondary" size="sm">
          Back to lecturers
        </Button>
      </div>
    </Card>
  );
}

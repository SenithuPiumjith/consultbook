import { Link } from 'react-router-dom';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { mockBookings } from '../../services/mockData.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function StudentDashboard() {
  const counts = { Pending: 0, Approved: 0, Rejected: 0, Cancelled: 0 };
  mockBookings.forEach((b) => {
    if (counts[b.bookingStatus] !== undefined) counts[b.bookingStatus] += 1;
  });

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h4 fw-bold mb-1">Student Dashboard</h1>
          <p className="text-muted small mb-0">
            Day 01 UI foundation (mock data aligned with <code>docs/api_contracts.md</code>).
          </p>
        </div>
        <div className="d-flex gap-2">
          <Button as={Link} to="/lecturers" variant="primary" size="sm">
            Find a lecturer
          </Button>
          <Button as={Link} to="/student/bookings" variant="outline-primary" size="sm">
            View all bookings
          </Button>
        </div>
      </div>

      <Row className="g-3 mb-4">
        {Object.entries(counts).map(([label, value]) => (
          <Col xs={6} md={3} key={label}>
            <Card className="cb-card h-100">
              <Card.Body>
                <div className="h3 fw-bold mb-1">{value}</div>
                <StatusBadge status={label} />
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Card className="cb-card">
        <Card.Body>
          <h2 className="h6 fw-semibold mb-3">Recent Bookings (Preview)</h2>
          <div className="d-flex flex-column gap-2">
            {mockBookings.map((b) => (
              <div
                key={b._id}
                className="cb-surface p-3 d-flex flex-wrap justify-content-between align-items-center gap-2"
              >
                <div>
                  <div className="fw-semibold small">{b.lecturerId.fullName}</div>
                  <div className="text-muted small">
                    {b.slotDate} · {b.startTime}–{b.endTime}
                  </div>
                </div>
                <StatusBadge status={b.bookingStatus} />
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

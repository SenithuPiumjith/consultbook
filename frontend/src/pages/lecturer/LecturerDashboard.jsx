import { Link } from 'react-router-dom';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { mockAvailabilitySlots, mockBookings } from '../../services/mockData.js';

export default function LecturerDashboard() {
  const pendingCount = mockBookings.filter((b) => b.bookingStatus === 'Pending').length;
  const approvedCount = mockBookings.filter((b) => b.bookingStatus === 'Approved').length;
  const openSlotsCount = mockAvailabilitySlots.filter(
    (s) => s.availabilityStatus === 'Available'
  ).length;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h4 fw-bold mb-1">Lecturer Dashboard</h1>
          <p className="text-muted small mb-0">
            Day 01 UI foundation (mock data aligned with <code>docs/api_contracts.md</code>).
          </p>
        </div>
        <div className="d-flex gap-2">
          <Button as={Link} to="/lecturer/availability" variant="primary" size="sm">
            Manage availability
          </Button>
          <Button as={Link} to="/lecturer/requests" variant="outline-primary" size="sm">
            Booking requests
          </Button>
        </div>
      </div>

      <Row className="g-3">
        <Col xs={12} md={4}>
          <Card className="cb-card h-100">
            <Card.Body>
              <div className="h3 fw-bold mb-1">{pendingCount}</div>
              <div className="text-muted small">Pending requests</div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4}>
          <Card className="cb-card h-100">
            <Card.Body>
              <div className="h3 fw-bold mb-1">{approvedCount}</div>
              <div className="text-muted small">Upcoming approved</div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4}>
          <Card className="cb-card h-100">
            <Card.Body>
              <div className="h3 fw-bold mb-1">{openSlotsCount}</div>
              <div className="text-muted small">Open slots</div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

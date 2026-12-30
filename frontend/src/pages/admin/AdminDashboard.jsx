import { Link } from 'react-router-dom';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { mockAdminStats } from '../../services/mockData.js';

export default function AdminDashboard() {
  const cards = [
    { label: 'Students', value: mockAdminStats.students },
    { label: 'Lecturers', value: mockAdminStats.lecturers },
    { label: 'Total bookings', value: mockAdminStats.totalBookings },
    { label: 'Pending bookings', value: mockAdminStats.byStatus.Pending },
  ];

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h4 fw-bold mb-1">Administrator Dashboard</h1>
          <p className="text-muted small mb-0">
            Day 01 UI foundation (mock data aligned with <code>GET /api/admin/stats</code>).
          </p>
        </div>
        <div className="d-flex gap-2">
          <Button as={Link} to="/admin/users" variant="primary" size="sm">
            User management
          </Button>
          <Button as={Link} to="/admin/bookings" variant="outline-primary" size="sm">
            All bookings
          </Button>
        </div>
      </div>

      <Row className="g-3">
        {cards.map((c) => (
          <Col xs={6} md={3} key={c.label}>
            <Card className="cb-card h-100">
              <Card.Body>
                <div className="h3 fw-bold mb-1">{c.value}</div>
                <div className="text-muted small">{c.label}</div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { mockLecturers } from '../../services/mockData.js';

export default function LecturerDirectory() {
  return (
    <div>
      <h1 className="h4 fw-bold mb-1">Lecturer Directory</h1>
      <p className="text-muted small mb-4">
        Day 01 foundation preview (search, filter, sort, and pagination connect to the API on Day
        03).
      </p>
      <Row className="g-3">
        {mockLecturers.map((l) => (
          <Col xs={12} md={4} key={l.userId}>
            <Card className="cb-card h-100">
              <Card.Body className="d-flex flex-column">
                <Card.Title as="h2" className="h6 fw-bold mb-1">
                  {l.fullName}
                </Card.Title>
                <div className="text-muted small mb-2">{l.department}</div>
                <div className="small mb-3">
                  <strong>Specialization:</strong> {l.specialization}
                </div>
                <Button
                  as={Link}
                  to={`/lecturers/${l.userId}`}
                  variant="outline-primary"
                  size="sm"
                  className="mt-auto"
                >
                  View profile &amp; slots
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

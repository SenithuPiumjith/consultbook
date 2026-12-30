import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap';
import api from '../services/api.js';

export default function Home() {
  const [apiStatus, setApiStatus] = useState('Checking...');
  const [statusVariant, setStatusVariant] = useState('secondary');

  useEffect(() => {
    let active = true;
    api
      .get('/health')
      .then((res) => {
        if (!active) return;
        setApiStatus(res.data?.message || 'API OK');
        setStatusVariant('success');
      })
      .catch(() => {
        if (!active) return;
        setApiStatus('API not reachable');
        setStatusVariant('warning');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="py-2">
      <div className="cb-card p-4 p-md-5 mb-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <span className="small fw-semibold text-primary">
            University of Sri Jayewardenepura · CSC 1051
          </span>
          <Badge bg={statusVariant} data-testid="api-health-badge">
            Backend: {apiStatus}
          </Badge>
        </div>
        <h1 className="display-6 fw-bold mb-3">ConsultBook</h1>
        <p className="lead text-muted mb-4" style={{ maxWidth: 680 }}>
          A centralized university lecturer consultation booking system. Find lecturers, browse
          available slots, submit consultation requests, and track approvals without scattered
          emails or booking clashes.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Button as={Link} to="/register" variant="primary">
            Create student account
          </Button>
          <Button as={Link} to="/login" variant="outline-primary">
            Log in
          </Button>
          <Button as={Link} to="/lecturers" variant="outline-secondary">
            Browse lecturers
          </Button>
        </div>
      </div>

      <Row className="g-3">
        <Col xs={12} md={4}>
          <Card className="cb-card h-100">
            <Card.Body>
              <Card.Title as="h2" className="h5 fw-semibold">
                For Students
              </Card.Title>
              <Card.Text className="text-muted small mb-0">
                Search lecturers by name or department, view future available slots, submit a
                consultation request with your reason, and track status updates.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4}>
          <Card className="cb-card h-100">
            <Card.Body>
              <Card.Title as="h2" className="h5 fw-semibold">
                For Lecturers
              </Card.Title>
              <Card.Text className="text-muted small mb-0">
                Publish consultation availability, edit or remove open slots, and approve or reject
                incoming student requests with optional notes.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4}>
          <Card className="cb-card h-100">
            <Card.Body>
              <Card.Title as="h2" className="h5 fw-semibold">
                For Administrators
              </Card.Title>
              <Card.Text className="text-muted small mb-0">
                Create lecturer accounts, manage user access, monitor all bookings across the
                faculty, and view basic consultation activity counts.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

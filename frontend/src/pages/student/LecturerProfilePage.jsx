import { useParams, Link } from 'react-router-dom';
import { Card, Button } from 'react-bootstrap';
import { mockLecturers, mockAvailabilitySlots } from '../../services/mockData.js';

export default function LecturerProfilePage() {
  const { id } = useParams();
  const lecturer = mockLecturers.find((l) => l.userId === id) || mockLecturers[0];
  const slots = mockAvailabilitySlots.filter(
    (s) => s.lecturerId === lecturer.userId && s.availabilityStatus === 'Available'
  );

  return (
    <div>
      <Card className="cb-card p-3 mb-4">
        <Card.Body>
          <h1 className="h4 fw-bold mb-1">{lecturer.fullName}</h1>
          <p className="text-muted small mb-2">
            {lecturer.department} · {lecturer.faculty} · {lecturer.officeLocation}
          </p>
          <p className="small mb-0">{lecturer.bio}</p>
        </Card.Body>
      </Card>

      <h2 className="h6 fw-semibold mb-3">Available Slots (Preview)</h2>
      {slots.length === 0 ? (
        <p className="text-muted small">No available slots in mock data for this lecturer.</p>
      ) : (
        <div className="d-flex flex-wrap gap-2">
          {slots.map((s) => (
            <Button
              key={s._id}
              as={Link}
              to={`/book/${s._id}`}
              variant="outline-primary"
              size="sm"
            >
              {s.date} · {s.startTime}–{s.endTime}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

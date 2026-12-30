import { Table } from 'react-bootstrap';
import { mockBookings } from '../../services/mockData.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function BookingRequests() {
  return (
    <div>
      <h1 className="h4 fw-bold mb-1">Incoming Booking Requests</h1>
      <p className="text-muted small mb-4">
        Day 01 foundation preview. Approve/reject actions with optional note modal are scheduled for
        Day 04.
      </p>
      <div className="cb-card p-3">
        <Table responsive hover className="mb-0 align-middle">
          <thead>
            <tr>
              <th>Student</th>
              <th>Date &amp; Time</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockBookings.map((b) => (
              <tr key={b._id}>
                <td>{b.studentId.fullName}</td>
                <td className="text-nowrap">
                  {b.slotDate} {b.startTime}–{b.endTime}
                </td>
                <td className="small">{b.consultationReason}</td>
                <td>
                  <StatusBadge status={b.bookingStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

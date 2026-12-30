import { Table } from 'react-bootstrap';
import { mockBookings } from '../../services/mockData.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function BookingOverview() {
  return (
    <div>
      <h1 className="h4 fw-bold mb-1">All Bookings Overview</h1>
      <p className="text-muted small mb-4">
        Day 01 foundation preview. Status and date-range filters connect to{' '}
        <code>GET /api/admin/bookings</code> on Day 05.
      </p>
      <div className="cb-card p-3">
        <Table responsive hover className="mb-0 align-middle">
          <thead>
            <tr>
              <th>Student</th>
              <th>Lecturer</th>
              <th>Date &amp; Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockBookings.map((b) => (
              <tr key={b._id}>
                <td>{b.studentId.fullName}</td>
                <td>{b.lecturerId.fullName}</td>
                <td className="text-nowrap">
                  {b.slotDate} {b.startTime}–{b.endTime}
                </td>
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

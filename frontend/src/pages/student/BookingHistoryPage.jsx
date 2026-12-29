import { Table } from 'react-bootstrap';
import { mockBookings } from '../../services/mockData.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function BookingHistoryPage() {
  return (
    <div>
      <h1 className="h4 fw-bold mb-1">My Bookings</h1>
      <p className="text-muted small mb-4">
        Day 01 foundation preview. Edit reason, cancel, and soft-delete actions will be connected on
        Day 04.
      </p>
      <div className="cb-card p-3">
        <Table responsive hover className="mb-0 align-middle">
          <thead>
            <tr>
              <th>Lecturer</th>
              <th>Date &amp; Time</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockBookings.map((b) => (
              <tr key={b._id}>
                <td>{b.lecturerId.fullName}</td>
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

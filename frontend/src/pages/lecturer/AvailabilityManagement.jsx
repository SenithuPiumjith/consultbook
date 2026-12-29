import { Table } from 'react-bootstrap';
import { mockAvailabilitySlots } from '../../services/mockData.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function AvailabilityManagement() {
  return (
    <div>
      <h1 className="h4 fw-bold mb-1">Availability Management</h1>
      <p className="text-muted small mb-4">
        Day 01 foundation preview. Create/edit/delete forms with validation connect to the API on
        Day 03.
      </p>
      <div className="cb-card p-3">
        <Table responsive hover className="mb-0 align-middle">
          <thead>
            <tr>
              <th>Date</th>
              <th>Start</th>
              <th>End</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockAvailabilitySlots.map((s) => (
              <tr key={s._id}>
                <td>{s.date}</td>
                <td>{s.startTime}</td>
                <td>{s.endTime}</td>
                <td>
                  <StatusBadge status={s.availabilityStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}

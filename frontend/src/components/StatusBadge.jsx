import { Badge } from 'react-bootstrap';

const STATUS_VARIANTS = {
  Pending: 'warning',
  Approved: 'success',
  Rejected: 'danger',
  Cancelled: 'secondary',
  Available: 'success',
  Booked: 'primary',
};

export default function StatusBadge({ status }) {
  const variant = STATUS_VARIANTS[status] || 'secondary';
  const textColor = status === 'Pending' ? 'dark' : undefined;

  return (
    <Badge bg={variant} text={textColor}>
      {status}
    </Badge>
  );
}

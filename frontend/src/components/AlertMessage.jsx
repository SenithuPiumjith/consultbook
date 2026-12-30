import { Alert } from 'react-bootstrap';

export default function AlertMessage({ variant = 'info', message, onClose, className = '' }) {
  if (!message) return null;

  return (
    <Alert
      variant={variant}
      dismissible={Boolean(onClose)}
      onClose={onClose}
      className={className}
      role="alert"
    >
      {message}
    </Alert>
  );
}

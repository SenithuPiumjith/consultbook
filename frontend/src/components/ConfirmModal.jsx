import { Modal, Button } from 'react-bootstrap';

export default function ConfirmModal({
  show,
  title = 'Confirm action',
  body = 'Are you sure you want to continue?',
  confirmLabel = 'Yes, continue',
  cancelLabel = 'No, go back',
  confirmVariant = 'danger',
  onConfirm,
  onCancel,
  busy = false,
}) {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{body}</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel} disabled={busy}>
          {cancelLabel}
        </Button>
        <Button variant={confirmVariant} onClick={onConfirm} disabled={busy}>
          {busy ? 'Please wait...' : confirmLabel}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

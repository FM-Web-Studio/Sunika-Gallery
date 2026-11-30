import Modal from '../../../../components/Modal';
import styles from './Confirm.module.css';

// The admin's "are you sure" step before anything is deleted.
const Confirm = ({ open, title, children, confirmLabel = 'Delete', busyLabel = 'Deleting', busy = false, onConfirm, onCancel }) => (
  <Modal open={open} onClose={() => busy || onCancel()} title={title} size="sm">
    <div className={styles.confirm}>
      <p>{children}</p>
      <div className={styles.actions}>
        <button type="button" className="btn btn-quiet" onClick={onCancel} disabled={busy}>Keep it</button>
        <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={busy}>
          {busy ? busyLabel : confirmLabel}
        </button>
      </div>
    </div>
  </Modal>
);

export default Confirm;

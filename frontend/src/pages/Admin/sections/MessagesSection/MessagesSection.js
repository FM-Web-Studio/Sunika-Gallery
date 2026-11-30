import { useState } from 'react';
import { FiCornerUpLeft, FiMail, FiTrash2 } from 'react-icons/fi';
import { useToast } from '../../../../components/Toast';
import { deleteMessage, markMessageRead } from '../../../../firebase/messages';
import { saveErrorMessage } from '../../../../lib/uploads';
import Kebab from '../../parts/Kebab';
import Confirm from '../../parts/Confirm';
import admin from '../../Admin.module.css';
import styles from './MessagesSection.module.css';

const when = (ts) => {
  const d = ts?.toDate?.();
  if (!d) return 'Just now';
  return d.toLocaleString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

const replyHref = (m) => `mailto:${m.email}?subject=${encodeURIComponent('Re: your message to Sunika Gallery')}`;

const MessagesSection = ({ messages }) => {
  const { notify } = useToast();
  const [openId, setOpenId] = useState(null);
  const [removing, setRemoving] = useState(null);
  const [busy, setBusy] = useState(false);

  const toggle = (m) => {
    setOpenId((id) => (id === m.id ? null : m.id));
    if (!m.read) markMessageRead(m.id).catch(() => {});
  };

  const setRead = (m, read) => markMessageRead(m.id, read).catch((err) => notify('error', saveErrorMessage(err)));

  const confirmDelete = async () => {
    const m = removing;
    setBusy(true);
    try {
      await deleteMessage(m.id);
      notify('success', `Message from ${m.name} deleted.`);
      setRemoving(null);
    } catch (err) {
      notify('error', saveErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={admin.section}>
      <div className={admin.sectionHead}>
        <div>
          <h1>Messages</h1>
          <p>Sent from the gallery contact form. Each one is also emailed to you.</p>
        </div>
      </div>

      {messages.length === 0 && (
        <p className={admin.empty}>No messages yet. When a visitor asks about a piece, it shows up here.</p>
      )}

      <ul className={styles.list}>
        {messages.map((m) => {
          const open = openId === m.id;
          return (
            <li key={m.id} className={`${styles.item} ${m.read ? '' : styles.unread}`}>
              <div className={styles.row}>
                <button type="button" className={styles.summary} onClick={() => toggle(m)} aria-expanded={open}>
                  <span className={styles.dot} aria-label={m.read ? undefined : 'Unread'} />
                  <span className={styles.from}>{m.name}</span>
                  <span className={styles.preview}>{m.message}</span>
                  <span className={styles.when}>{when(m.createdAt)}</span>
                </button>
                <Kebab
                  name={`the message from ${m.name}`}
                  items={[
                    { label: 'Reply by email', icon: FiCornerUpLeft, onSelect: () => { window.location.href = replyHref(m); } },
                    { label: m.read ? 'Mark as unread' : 'Mark as read', icon: FiMail, onSelect: () => setRead(m, !m.read) },
                    { label: 'Delete', icon: FiTrash2, danger: true, onSelect: () => setRemoving(m) },
                  ]}
                />
              </div>
              {open && (
                <div className={styles.body}>
                  <p className={styles.address}>{m.email}</p>
                  <p className={styles.text}>{m.message}</p>
                  <div className={styles.actions}>
                    <a className="btn btn-primary" href={replyHref(m)}>
                      <FiCornerUpLeft aria-hidden="true" /> Reply by email
                    </a>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <Confirm
        open={!!removing}
        title="Delete this message?"
        busy={busy}
        onConfirm={confirmDelete}
        onCancel={() => setRemoving(null)}
      >
        The message from {removing?.name} will be deleted. This cannot be undone.
      </Confirm>
    </div>
  );
};

export default MessagesSection;

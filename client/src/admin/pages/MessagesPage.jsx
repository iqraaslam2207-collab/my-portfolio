import { useEffect, useState } from 'react';
import { FiCheck, FiMail } from 'react-icons/fi';
import { api } from '../../api';
import { DeleteButton, Empty, PageHead, useList, useToast } from '../ui';

export default function MessagesPage() {
  const { items, load, loading } = useList('/messages');
  const toast = useToast();
  const [filter, setFilter] = useState('all');
  useEffect(() => { load(); }, [load]);

  const mark = async (m, read) => {
    try { await api(`/messages/${m._id}/read`, { method: 'PATCH', body: { read }, auth: true }); load(); }
    catch (err) { toast(err.message, 'error'); }
  };
  const remove = async (id) => {
    try { await api(`/messages/${id}`, { method: 'DELETE', auth: true }); toast('Message deleted'); load(); }
    catch (err) { toast(err.message, 'error'); }
  };
  const shown = filter === 'unread' ? items.filter((m) => !m.read) : items;

  return (
    <>
      <PageHead
        title="Messages"
        text="Messages sent from the contact form on your website."
        action={
          <div className="seg">
            <button className={filter === 'all' ? 'on' : ''} onClick={() => setFilter('all')}>All ({items.length})</button>
            <button className={filter === 'unread' ? 'on' : ''} onClick={() => setFilter('unread')}>Unread ({items.filter((m) => !m.read).length})</button>
          </div>
        }
      />
      {!loading && shown.length === 0 && <Empty text={filter === 'unread' ? 'No unread messages.' : 'No messages yet.'} />}
      <div className="messages">
        {shown.map((m) => (
          <article key={m._id} className={`message card ${m.read ? '' : 'message--unread'}`}>
            <header>
              <span className="topbar__avatar">{m.name[0].toUpperCase()}</span>
              <div className="message__who">
                <strong>{m.name}</strong>
                <a href={`mailto:${m.email}`} className="muted">{m.email}</a>
              </div>
              <small className="muted">{new Date(m.createdAt).toLocaleString()}</small>
            </header>
            <p>{m.message}</p>
            <footer>
              <a className="btn btn--ghost btn--xs" href={`mailto:${m.email}?subject=Re: your message`}><FiMail /> Reply</a>
              <button className="btn btn--ghost btn--xs" onClick={() => mark(m, !m.read)}><FiCheck /> {m.read ? 'Mark unread' : 'Mark read'}</button>
              <DeleteButton onConfirm={() => remove(m._id)} />
            </footer>
          </article>
        ))}
      </div>
    </>
  );
}

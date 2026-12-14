import { useEffect, useState } from 'react';
import { FiEdit2, FiPlus } from 'react-icons/fi';
import { api } from '../../api';
import { useSite } from '../../context/SiteContext';
import { DeleteButton, Empty, Modal, PageHead, useList, useToast } from '../ui';

const blank = { title: '', issuer: '', date: '', url: '', order: 0 };

export default function CertificationsPage() {
  const { items, load, loading } = useList('/certifications');
  const { reload } = useSite();
  const toast = useToast();
  const [edit, setEdit] = useState(null);

  useEffect(() => { load(); }, [load]);
  const set = (k) => (e) => setEdit({ ...edit, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    try {
      const { title, issuer, date, url } = edit;
      const body = { title, issuer, date, url, order: Number(edit.order) || 0 };
      if (edit._id) await api(`/certifications/${edit._id}`, { method: 'PUT', body, auth: true });
      else await api('/certifications', { method: 'POST', body, auth: true });
      toast(edit._id ? 'Updated' : 'Added');
      setEdit(null);
      load(); reload();
    } catch (err) { toast(err.message, 'error'); }
  };
  const remove = async (id) => {
    try { await api(`/certifications/${id}`, { method: 'DELETE', auth: true }); toast('Deleted'); load(); reload(); }
    catch (err) { toast(err.message, 'error'); }
  };

  return (
    <>
      <PageHead title="Certifications" text="Courses and certificates shown on your website." action={<button className="btn btn--primary btn--sm" onClick={() => setEdit(blank)}><FiPlus /> Add certificate</button>} />
      {!loading && items.length === 0 && <Empty text="No certifications added yet." />}
      <div className="table card">
        {items.map((x) => (
          <div key={x._id} className="table__row">
            <div className="table__main">
              <strong>{x.title}</strong>
              <span className="muted">{x.issuer}</span>
            </div>
            {x.date ? <span className="pill">{x.date}</span> : <span />}
            <span className="row-actions">
              <button className="icon-btn" onClick={() => setEdit(x)} aria-label="Edit"><FiEdit2 /></button>
              <DeleteButton onConfirm={() => remove(x._id)} />
            </span>
          </div>
        ))}
      </div>

      <Modal open={!!edit} title={edit?._id ? 'Edit certificate' : 'Add certificate'} onClose={() => setEdit(null)}>
        {edit && (
          <form onSubmit={save}>
            <label className="field"><span>Certificate title</span><input required maxLength={120} value={edit.title} onChange={set('title')} /></label>
            <div className="field-row">
              <label className="field"><span>Issued by</span><input required maxLength={120} value={edit.issuer} onChange={set('issuer')} /></label>
              <label className="field"><span>Date (e.g. Jul 2026)</span><input maxLength={30} value={edit.date} onChange={set('date')} /></label>
            </div>
            <div className="field-row">
              <label className="field"><span>Certificate link (optional)</span><input type="url" maxLength={500} value={edit.url} onChange={set('url')} placeholder="https://..." /></label>
              <label className="field"><span>Order (small first)</span><input type="number" value={edit.order} onChange={set('order')} /></label>
            </div>
            <div className="modal__foot">
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setEdit(null)}>Cancel</button>
              <button className="btn btn--primary btn--sm">Save</button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}

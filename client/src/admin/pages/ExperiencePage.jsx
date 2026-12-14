import { useEffect, useState } from 'react';
import { FiEdit2, FiPlus } from 'react-icons/fi';
import { api } from '../../api';
import { useSite } from '../../context/SiteContext';
import { DeleteButton, Empty, Modal, PageHead, useList, useToast } from '../ui';

const blank = { title: '', company: '', location: '', startDate: '', endDate: 'Present', description: '', order: 0 };

export default function ExperiencePage() {
  const { items, load, loading } = useList('/experience');
  const { reload } = useSite();
  const toast = useToast();
  const [edit, setEdit] = useState(null);

  useEffect(() => { load(); }, [load]);
  const set = (k) => (e) => setEdit({ ...edit, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    try {
      const { title, company, location, startDate, endDate, description } = edit;
      const body = { title, company, location, startDate, endDate, description, order: Number(edit.order) || 0 };
      if (edit._id) await api(`/experience/${edit._id}`, { method: 'PUT', body, auth: true });
      else await api('/experience', { method: 'POST', body, auth: true });
      toast(edit._id ? 'Updated' : 'Added');
      setEdit(null);
      load(); reload();
    } catch (err) { toast(err.message, 'error'); }
  };
  const remove = async (id) => {
    try { await api(`/experience/${id}`, { method: 'DELETE', auth: true }); toast('Deleted'); load(); reload(); }
    catch (err) { toast(err.message, 'error'); }
  };

  return (
    <>
      <PageHead title="Experience" text="Jobs and roles shown on the timeline." action={<button className="btn btn--primary btn--sm" onClick={() => setEdit(blank)}><FiPlus /> Add experience</button>} />
      {!loading && items.length === 0 && <Empty text="No experience added yet." />}
      <div className="table card">
        {items.map((x) => (
          <div key={x._id} className="table__row">
            <div className="table__main">
              <strong>{x.title}</strong>
              <span className="muted">{x.company}{x.location ? ` · ${x.location}` : ''}</span>
            </div>
            <span className="pill">{x.startDate} — {x.endDate || 'Present'}</span>
            <span className="row-actions">
              <button className="icon-btn" onClick={() => setEdit(x)} aria-label="Edit"><FiEdit2 /></button>
              <DeleteButton onConfirm={() => remove(x._id)} />
            </span>
          </div>
        ))}
      </div>

      <Modal open={!!edit} title={edit?._id ? 'Edit experience' : 'Add experience'} onClose={() => setEdit(null)}>
        {edit && (
          <form onSubmit={save}>
            <div className="field-row">
              <label className="field"><span>Job title</span><input required maxLength={100} value={edit.title} onChange={set('title')} /></label>
              <label className="field"><span>Company</span><input required maxLength={100} value={edit.company} onChange={set('company')} /></label>
            </div>
            <div className="field-row">
              <label className="field"><span>Start (e.g. Jan 2023)</span><input required maxLength={30} value={edit.startDate} onChange={set('startDate')} /></label>
              <label className="field"><span>End (or Present)</span><input maxLength={30} value={edit.endDate} onChange={set('endDate')} /></label>
            </div>
            <div className="field-row">
              <label className="field"><span>Location</span><input maxLength={100} value={edit.location} onChange={set('location')} /></label>
              <label className="field"><span>Order (small first)</span><input type="number" value={edit.order} onChange={set('order')} /></label>
            </div>
            <label className="field"><span>What did you do?</span><textarea rows={4} maxLength={1500} value={edit.description} onChange={set('description')} /></label>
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

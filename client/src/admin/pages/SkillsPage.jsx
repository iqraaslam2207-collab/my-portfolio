import { useEffect, useState } from 'react';
import { FiEdit2, FiPlus } from 'react-icons/fi';
import { api } from '../../api';
import { useSite } from '../../context/SiteContext';
import SkillIcon, { ICON_NAMES } from '../../components/SkillIcon';
import { DeleteButton, Modal, PageHead, useList, useToast } from '../ui';

const CATS = ['Frontend', 'Backend', 'Database', 'Tools'];
const blank = { name: '', category: 'Frontend', icon: '', order: 0 };

export default function SkillsPage() {
  const { items, load } = useList('/skills');
  const { reload } = useSite();
  const toast = useToast();
  const [edit, setEdit] = useState(null);

  useEffect(() => { load(); }, [load]);

  const save = async (e) => {
    e.preventDefault();
    try {
      const body = { name: edit.name, category: edit.category, icon: edit.icon, order: Number(edit.order) || 0 };
      if (edit._id) await api(`/skills/${edit._id}`, { method: 'PUT', body, auth: true });
      else await api('/skills', { method: 'POST', body, auth: true });
      toast(edit._id ? 'Skill updated' : 'Skill added');
      setEdit(null);
      load(); reload();
    } catch (err) { toast(err.message, 'error'); }
  };
  const remove = async (id) => {
    try { await api(`/skills/${id}`, { method: 'DELETE', auth: true }); toast('Skill deleted'); load(); reload(); }
    catch (err) { toast(err.message, 'error'); }
  };

  return (
    <>
      <PageHead title="Skills" text="Grouped by category on the website." action={<button className="btn btn--primary btn--sm" onClick={() => setEdit(blank)}><FiPlus /> Add skill</button>} />
      <div className="cat-grid">
        {CATS.map((c) => (
          <section key={c} className="panel card">
            <h3>{c} <small className="muted">({items.filter((s) => s.category === c).length})</small></h3>
            <ul className="chip-list">
              {items.filter((s) => s.category === c).map((s) => (
                <li key={s._id} className="chip">
                  <SkillIcon icon={s.icon} name={s.name} category={s.category} size={16} />
                  <span>{s.name}</span>
                  <button className="icon-btn" onClick={() => setEdit(s)} aria-label={`Edit ${s.name}`}><FiEdit2 size={14} /></button>
                  <DeleteButton onConfirm={() => remove(s._id)} />
                </li>
              ))}
            </ul>
            <button className="add-inline" onClick={() => setEdit({ ...blank, category: c })}><FiPlus /> Add {c.toLowerCase()} skill</button>
          </section>
        ))}
      </div>

      <Modal open={!!edit} title={edit?._id ? 'Edit skill' : 'Add skill'} onClose={() => setEdit(null)}>
        {edit && (
          <form onSubmit={save}>
            <label className="field"><span>Skill name</span><input required autoFocus maxLength={40} value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} placeholder="e.g. React" /></label>
            <div className="field-row">
              <label className="field"><span>Category</span>
                <select value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
              </label>
              <label className="field"><span>Order</span><input type="number" value={edit.order} onChange={(e) => setEdit({ ...edit, order: e.target.value })} /></label>
            </div>
            <label className="field"><span>Icon (optional — auto from name)</span>
              <select value={edit.icon} onChange={(e) => setEdit({ ...edit, icon: e.target.value })}>
                <option value="">Auto</option>
                {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <div className="icon-preview"><SkillIcon icon={edit.icon} name={edit.name} category={edit.category} size={28} /> <span className="muted">Preview</span></div>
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

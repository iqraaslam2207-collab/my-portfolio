import { useEffect, useState } from 'react';
import { FiEdit2, FiExternalLink, FiGithub, FiPlus, FiStar } from 'react-icons/fi';
import { api } from '../../api';
import { useSite } from '../../context/SiteContext';
import { ProjectImage } from '../../components/ProjectCard';
import { DeleteButton, Empty, ImageUpload, Modal, PageHead, useList, useToast } from '../ui';

const blank = { title: '', shortDescription: '', description: '', image: '', tags: '', liveUrl: '', codeUrl: '', featured: false, order: 0 };

export default function ProjectsPage() {
  const { items, load, loading } = useList('/projects');
  const { reload } = useSite();
  const toast = useToast();
  const [edit, setEdit] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, [load]);
  const set = (k) => (e) => setEdit({ ...edit, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const body = { ...edit, order: Number(edit.order) || 0 };
      delete body._id; delete body.createdAt; delete body.updatedAt; delete body.__v;
      if (edit._id) await api(`/projects/${edit._id}`, { method: 'PUT', body, auth: true });
      else await api('/projects', { method: 'POST', body, auth: true });
      toast(edit._id ? 'Project updated' : 'Project added');
      setEdit(null);
      load(); reload();
    } catch (err) { toast(err.message, 'error'); }
    finally { setSaving(false); }
  };
  const toggleFeatured = async (p) => {
    try { await api(`/projects/${p._id}`, { method: 'PUT', body: { featured: !p.featured }, auth: true }); load(); reload(); }
    catch (err) { toast(err.message, 'error'); }
  };
  const remove = async (id) => {
    try { await api(`/projects/${id}`, { method: 'DELETE', auth: true }); toast('Project deleted'); load(); reload(); }
    catch (err) { toast(err.message, 'error'); }
  };

  return (
    <>
      <PageHead title="Projects" text="Add your best work. Featured projects show first." action={<button className="btn btn--primary btn--sm" onClick={() => setEdit(blank)}><FiPlus /> Add project</button>} />
      {!loading && items.length === 0 && <Empty text="No projects yet." action={<button className="btn btn--primary btn--sm" onClick={() => setEdit(blank)}>Add your first project</button>} />}
      <div className="admin-projects">
        {items.map((p) => (
          <article key={p._id} className="admin-project card">
            <div className="admin-project__img"><ProjectImage project={p} /></div>
            <div className="admin-project__body">
              <div className="admin-project__title">
                <h3>{p.title}</h3>
                <button className={`star ${p.featured ? 'star--on' : ''}`} onClick={() => toggleFeatured(p)} title={p.featured ? 'Featured (click to remove)' : 'Mark as featured'} aria-label="Toggle featured"><FiStar /></button>
              </div>
              <p className="muted">{p.shortDescription}</p>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="admin-project__foot">
                <span className="links">
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" title="Live"><FiExternalLink /></a>}
                  {p.codeUrl && <a href={p.codeUrl} target="_blank" rel="noreferrer" title="Code"><FiGithub /></a>}
                  <small className="muted">Order: {p.order}</small>
                </span>
                <span className="row-actions">
                  <button className="icon-btn" onClick={() => setEdit({ ...p, tags: p.tags.join(', ') })} aria-label="Edit"><FiEdit2 /></button>
                  <DeleteButton onConfirm={() => remove(p._id)} />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Modal open={!!edit} title={edit?._id ? 'Edit project' : 'Add project'} onClose={() => setEdit(null)} wide>
        {edit && (
          <form onSubmit={save}>
            <ImageUpload label="Project image (16:10 looks best)" value={edit.image} onChange={(image) => setEdit({ ...edit, image })} />
            <div className="field-row">
              <label className="field"><span>Title</span><input required maxLength={100} value={edit.title} onChange={set('title')} /></label>
              <label className="field"><span>Tags (comma separated)</span><input value={edit.tags} onChange={set('tags')} placeholder="React, Node.js, MongoDB" /></label>
            </div>
            <label className="field"><span>Short description (card)</span><input required maxLength={220} value={edit.shortDescription} onChange={set('shortDescription')} /></label>
            <label className="field"><span>Full description (detail page)</span><textarea rows={5} maxLength={5000} value={edit.description} onChange={set('description')} /></label>
            <div className="field-row">
              <label className="field"><span>Live link</span><input type="url" value={edit.liveUrl} onChange={set('liveUrl')} placeholder="https://..." /></label>
              <label className="field"><span>Code link</span><input type="url" value={edit.codeUrl} onChange={set('codeUrl')} placeholder="https://github.com/..." /></label>
            </div>
            <div className="field-row">
              <label className="field"><span>Order (small number shows first)</span><input type="number" value={edit.order} onChange={set('order')} /></label>
              <label className="field switch-field"><span>Featured</span><span className="switch"><input type="checkbox" checked={edit.featured} onChange={set('featured')} /><i /></span></label>
            </div>
            <div className="modal__foot">
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setEdit(null)}>Cancel</button>
              <button className="btn btn--primary btn--sm" disabled={saving}>{saving ? 'Saving...' : 'Save project'}</button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}

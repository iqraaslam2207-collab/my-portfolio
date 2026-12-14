import { useEffect, useState } from 'react';
import { FiSave } from 'react-icons/fi';
import { api } from '../../api';
import { useSite } from '../../context/SiteContext';
import { ImageUpload, PageHead, useToast } from '../ui';

export default function ProfilePage() {
  const { reload } = useSite();
  const toast = useToast();
  const [f, setF] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api('/profile').then((p) => setF({ ...p, typingRoles: (p.typingRoles || []).join(', ') }));
  }, []);
  if (!f) return <div className="page-loader small"><span /></div>;

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const setSocial = (k) => (e) => setF({ ...f, socials: { ...f.socials, [k]: e.target.value } });
  const setStat = (i, k) => (e) => setF({ ...f, stats: f.stats.map((s, j) => (j === i ? { ...s, [k]: e.target.value } : s)) });

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const body = {
        name: f.name, role: f.role, typingRoles: f.typingRoles, intro: f.intro, statement: f.statement, about: f.about, location: f.location,
        availableForWork: f.availableForWork, photo: f.photo, cvUrl: f.cvUrl, email: f.email, phone: f.phone,
        socials: f.socials, stats: f.stats.map((s) => ({ ...s, value: Number(s.value) })), seoTitle: f.seoTitle, seoDescription: f.seoDescription,
      };
      const p = await api('/profile', { method: 'PUT', body, auth: true });
      setF({ ...p, typingRoles: p.typingRoles.join(', ') });
      reload();
      toast('Profile saved');
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save}>
      <PageHead title="Profile" text="Your name, intro, photo and links shown on the website." action={<button className="btn btn--primary btn--sm" disabled={saving}><FiSave /> {saving ? 'Saving...' : 'Save changes'}</button>} />
      <div className="form-grid">
        <section className="panel card">
          <h3>Basic info</h3>
          <ImageUpload label="Profile photo (a cut-out with no background looks best)" value={f.photo} onChange={(photo) => setF({ ...f, photo })} round />
          <div className="field-row">
            <label className="field"><span>Full name</span><input required maxLength={80} value={f.name} onChange={set('name')} /></label>
            <label className="field"><span>Role / title</span><input maxLength={80} value={f.role} onChange={set('role')} /></label>
          </div>
          <label className="field"><span>Roles / specialties (comma separated)</span><input value={f.typingRoles} onChange={set('typingRoles')} placeholder="Frontend Developer, React Developer" /></label>
          <label className="field"><span>Short intro (hero)</span><textarea rows={2} maxLength={300} value={f.intro} onChange={set('intro')} /></label>
          <label className="field"><span>Big statement (intro section; put *stars* around words to make them rose pink)</span><textarea rows={3} maxLength={400} value={f.statement || ''} onChange={set('statement')} /></label>
          <label className="field"><span>About me (new line = new paragraph)</span><textarea rows={6} maxLength={2000} value={f.about} onChange={set('about')} /></label>
          <div className="field-row">
            <label className="field"><span>Location</span><input maxLength={80} value={f.location} onChange={set('location')} /></label>
            <label className="field switch-field">
              <span>Available for work badge</span>
              <span className="switch"><input type="checkbox" checked={f.availableForWork} onChange={set('availableForWork')} /><i /></span>
            </label>
          </div>
        </section>

        <div className="stack">
          <section className="panel card">
            <h3>Contact & links</h3>
            <div className="field-row">
              <label className="field"><span>Email</span><input type="email" value={f.email} onChange={set('email')} /></label>
              <label className="field"><span>Phone (optional)</span><input value={f.phone} onChange={set('phone')} /></label>
            </div>
            <label className="field"><span>CV link (Google Drive / PDF link)</span><input type="url" value={f.cvUrl} onChange={set('cvUrl')} placeholder="https://..." /></label>
            <label className="field"><span>GitHub</span><input type="url" value={f.socials.github} onChange={setSocial('github')} placeholder="https://github.com/username" /></label>
            <label className="field"><span>LinkedIn</span><input type="url" value={f.socials.linkedin} onChange={setSocial('linkedin')} placeholder="https://linkedin.com/in/username" /></label>
            <label className="field"><span>Twitter / X (optional)</span><input type="url" value={f.socials.twitter} onChange={setSocial('twitter')} /></label>
          </section>
          <section className="panel card">
            <h3>Numbers ("The numbers, and the paper")</h3>
            {f.stats.map((s, i) => (
              <div className="stat-row" key={i}>
                <input aria-label="Value" type="number" min="0" value={s.value} onChange={setStat(i, 'value')} />
                <input aria-label="Suffix" maxLength={4} value={s.suffix} onChange={setStat(i, 'suffix')} placeholder="+" />
                <input aria-label="Label" maxLength={40} value={s.label} onChange={setStat(i, 'label')} />
              </div>
            ))}
          </section>
          <section className="panel card">
            <h3>SEO (Google)</h3>
            <label className="field"><span>Page title</span><input maxLength={120} value={f.seoTitle} onChange={set('seoTitle')} /></label>
            <label className="field"><span>Meta description</span><textarea rows={2} maxLength={300} value={f.seoDescription} onChange={set('seoDescription')} /></label>
          </section>
        </div>
      </div>
    </form>
  );
}

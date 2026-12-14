import { useEffect, useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import { api } from '../../api';
import { useSite } from '../../context/SiteContext';
import { PageHead, useToast } from '../ui';

const COLORS = ['#e8a0b4', '#e58bb1', '#d97b9c', '#f0b7c6', '#c9a4c4', '#a8b8e8', '#9fd8c9', '#ede6da'];

export default function SettingsPage() {
  const { profile, reload, applyAccent } = useSite();
  const toast = useToast();
  const [color, setColor] = useState(profile?.accentColor || '#e8a0b4');
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (profile?.accentColor) setColor(profile.accentColor); }, [profile?.accentColor]);

  const pick = (c) => { setColor(c); applyAccent(c); };
  const saveColor = async () => {
    try { await api('/profile', { method: 'PUT', body: { accentColor: color }, auth: true }); reload(); toast('Theme color saved'); }
    catch (err) { toast(err.message, 'error'); }
  };
  const changePw = async (e) => {
    e.preventDefault();
    if (pw.newPassword !== pw.confirm) return toast('New passwords do not match', 'error');
    setBusy(true);
    try {
      await api('/auth/password', { method: 'PUT', body: { currentPassword: pw.currentPassword, newPassword: pw.newPassword }, auth: true });
      setPw({ currentPassword: '', newPassword: '', confirm: '' });
      toast('Password changed');
    } catch (err) { toast(err.message, 'error'); }
    finally { setBusy(false); }
  };

  return (
    <>
      <PageHead title="Settings" text="Theme color and admin password." />
      <div className="form-grid">
        <section className="panel card">
          <h3>Accent color</h3>
          <p className="muted">Used for buttons, highlights and links across the website.</p>
          <div className="swatches">
            {COLORS.map((c) => (
              <button key={c} type="button" className={`swatch ${color === c ? 'swatch--on' : ''}`} style={{ background: c }} onClick={() => pick(c)} aria-label={c}>
                {color === c && <FiCheck />}
              </button>
            ))}
            <label className="swatch swatch--custom" title="Custom color">
              <input type="color" value={color} onChange={(e) => pick(e.target.value)} aria-label="Custom color" />
            </label>
          </div>
          <div className="color-preview">
            <span className="btn btn--primary btn--sm">Button preview</span>
            <code>{color}</code>
          </div>
          <button className="btn btn--primary btn--sm" onClick={saveColor}>Save color</button>
        </section>
        <section className="panel card">
          <h3>Change password</h3>
          <form onSubmit={changePw}>
            <label className="field"><span>Current password</span><input type="password" required autoComplete="current-password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></label>
            <label className="field"><span>New password (min 8 characters)</span><input type="password" required minLength={8} autoComplete="new-password" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></label>
            <label className="field"><span>Confirm new password</span><input type="password" required minLength={8} autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} /></label>
            <button className="btn btn--primary btn--sm" disabled={busy}>{busy ? 'Saving...' : 'Update password'}</button>
          </form>
        </section>
      </div>
    </>
  );
}

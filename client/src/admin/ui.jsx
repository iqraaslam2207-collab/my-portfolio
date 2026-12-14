import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiAlertCircle, FiCheckCircle, FiImage, FiTrash2, FiUpload, FiX } from 'react-icons/fi';
import { api, assetUrl } from '../api';

/* ---------- Toasts ---------- */
const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((msg, type = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} className={`toast toast--${t.type}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}>
              {t.type === 'error' ? <FiAlertCircle /> : <FiCheckCircle />} {t.msg}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

/* ---------- Modal ---------- */
export function Modal({ open, title, onClose, children, wide }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div className={`modal__box card ${wide ? 'modal__box--wide' : ''}`} initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} role="dialog" aria-modal="true" aria-label={title}>
            <div className="modal__head">
              <h2>{title}</h2>
              <button className="icon-btn" onClick={onClose} aria-label="Close"><FiX /></button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Confirm delete ---------- */
export function DeleteButton({ onConfirm, label = 'Delete' }) {
  const [ask, setAsk] = useState(false);
  if (ask)
    return (
      <span className="confirm">
        <span>Sure?</span>
        <button className="btn btn--danger btn--xs" onClick={() => { setAsk(false); onConfirm(); }}>Yes</button>
        <button className="btn btn--ghost btn--xs" onClick={() => setAsk(false)}>No</button>
      </span>
    );
  return (
    <button className="icon-btn icon-btn--danger" onClick={() => setAsk(true)} aria-label={label} title={label}>
      <FiTrash2 />
    </button>
  );
}

/* ---------- Image upload ---------- */
export function ImageUpload({ value, onChange, label = 'Image', round }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const toast = useToast();

  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return setError('Only JPG, PNG or WEBP images');
    if (file.size > 2 * 1024 * 1024) return setError('Image must be 2MB or smaller');
    const fd = new FormData();
    fd.append('image', file);
    setBusy(true);
    try {
      const r = await api('/upload', { method: 'POST', body: fd, auth: true });
      onChange(r.url);
      toast('Image uploaded');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="field">
      <span>{label}</span>
      <div className="upload">
        <div className={`upload__preview ${round ? 'upload__preview--round' : ''}`}>
          {value ? <img src={assetUrl(value)} alt="" /> : <FiImage size={26} />}
        </div>
        <div className="upload__actions">
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => ref.current?.click()} disabled={busy}>
            <FiUpload /> {busy ? 'Uploading...' : value ? 'Change' : 'Upload'}
          </button>
          {value && <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange('')}>Remove</button>}
          <small className="muted">JPG, PNG or WEBP · max 2MB</small>
          {error && <small className="form-error">{error}</small>}
        </div>
        <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={pick} />
      </div>
    </div>
  );
}

export function Empty({ text, action }) {
  return (
    <div className="empty card">
      <p className="muted">{text}</p>
      {action}
    </div>
  );
}

export function PageHead({ title, text, action }) {
  return (
    <div className="page-head">
      <div>
        <h2>{title}</h2>
        {text && <p className="muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

// small hook for loading a list
export function useList(path) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    try {
      setItems(await api(path, { auth: true }));
    } finally {
      setLoading(false);
    }
  }, [path]);
  return { items, setItems, loading, load };
}

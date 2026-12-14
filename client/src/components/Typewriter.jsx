import { useEffect, useState } from 'react';
import { reducedMotion } from '../lib/motion';

// Types a role, holds, deletes it, then types the next one.
export default function Typewriter({ words = [], start = true }) {
  const list = words.filter(Boolean);
  const [still] = useState(() => reducedMotion());
  const [i, setI] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!start || still || !list.length) return undefined;
    const word = list[i % list.length];
    let delay = deleting ? 38 : 78;
    if (!deleting && text === word) delay = 1700;
    if (deleting && text.length <= 1) delay = 140;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text.length <= 1) { setDeleting(false); setI((n) => n + 1); setText(list[(i + 1) % list.length].slice(0, 1)); }
      else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, start, still, list.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!list.length) return null;
  if (still) return <span className="r-type">{list[0]}</span>;
  return (
    <span className="r-type" aria-label={list.join(', ')}>
      <span aria-hidden="true">{text || '\u00a0'}</span>
      <span className="r-type__caret" aria-hidden="true" />
    </span>
  );
}

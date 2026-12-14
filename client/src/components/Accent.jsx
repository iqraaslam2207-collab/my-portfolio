// Text where *words in stars* become italic rose serif words.
export default function Accent({ text = '' }) {
  return String(text)
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part, i) =>
      part.startsWith('*') && part.endsWith('*') ? <em key={i} className="r-accent">{part.slice(1, -1)}</em> : <span key={i}>{part}</span>
    );
}

export const plain = (text = '') => String(text).replace(/\*/g, '');

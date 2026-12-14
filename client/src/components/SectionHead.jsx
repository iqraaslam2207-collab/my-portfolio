// Section eyebrow + serif heading. Title may contain <em> for italic rose words.
export default function SectionHead({ label, title, children }) {
  return (
    <div className="r-head">
      <p className="r-eyebrow" data-reveal>{label}</p>
      {title && <h2 className="r-title" data-reveal>{title}</h2>}
      {children}
    </div>
  );
}

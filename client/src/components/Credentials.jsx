import SectionHead from './SectionHead';
import CountUp from './CountUp';

const pad = (n) => String(n).padStart(2, '0');

export default function Credentials({ stats = [], items = [] }) {
  const certs = items.slice().sort((a, b) => a.order - b.order);
  return (
    <section className="r-section r-section--alt" id="credentials">
      <div className="r-wrap">
        <SectionHead label="Credentials" title={<>The numbers, <em>and the paper</em></>} />
        {stats.length > 0 && (
          <div className="r-numbers" data-reveal>
            {stats.map((s) => (
              <div className="r-stat" key={s.label}>
                <b><CountUp value={s.value} suffix={s.suffix || ''} /></b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        )}
        <div className="r-certs">
          {certs.map((c, i) => (
            <article className="r-cert" key={c._id || c.title} data-reveal>
              <span className="r-cert__no">{pad(i + 1)}</span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
              </div>
              <span className="r-cert__date">{c.date || ''}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

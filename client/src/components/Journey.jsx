import SectionHead from './SectionHead';

export default function Journey({ items = [] }) {
  const list = items.slice().sort((a, b) => a.order - b.order);
  return (
    <section className="r-section" id="journey">
      <div className="r-wrap">
        <SectionHead label="Journey" title={<>Education &amp; <em>experience</em></>} />
        <div className="r-timeline">
          {list.map((it) => (
            <article className="r-step" key={it._id || it.title} data-reveal>
              <p className="r-step__date">{[it.startDate, it.endDate].filter(Boolean).join(' — ')}</p>
              <h3>{it.title}</h3>
              <p className="r-step__org">
                <b>{it.company}</b>{it.location ? ` · ${it.location}` : ''}
              </p>
              {it.description && <p className="r-step__desc">{it.description}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

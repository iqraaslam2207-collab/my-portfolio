import SectionHead from './SectionHead';
import SkillIcon from './SkillIcon';

const ORDER = ['Frontend', 'Backend', 'Database', 'Tools'];

export default function Skills({ skills = [] }) {
  const groups = ORDER
    .map((cat) => [cat, skills.filter((s) => s.category === cat).sort((a, b) => a.order - b.order)])
    .filter(([, list]) => list.length);
  const other = skills.filter((s) => !ORDER.includes(s.category));
  if (other.length) groups.push(['More', other]);
  const marquee = skills.slice().sort((a, b) => a.order - b.order);

  return (
    <section className="r-section r-section--alt" id="skills">
      <div className="r-wrap">
        <SectionHead label="Skills" title={<>The stack, <em>in my hands</em></>} />
        <div className="r-skillgrid" data-reveal>
          {groups.map(([cat, list]) => (
            <div className="r-skillgroup" key={cat}>
              <h3>{cat}</h3>
              <ul className="r-pills">
                {list.map((s) => (
                  <li key={s._id || s.name}>
                    <SkillIcon icon={s.icon} name={s.name} category={s.category} size={17} />
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {marquee.length > 0 && (
        <div className="r-marquee" aria-hidden="true">
          <div className="r-marquee__track">
            {[...marquee, ...marquee].map((s, i) => (
              <span key={i}>{s.name} <b>✦</b></span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

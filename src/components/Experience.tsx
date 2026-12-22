import { LocaleContent, profile } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

interface ExperienceProps {
  t: LocaleContent['experience'];
}

export function Experience({ t }: ExperienceProps) {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="experience" className="band" aria-labelledby="experience-heading">
      <div className="wrap">
        <div className="section-bar">
          <div className="section-title-group">
            <span className="section-idx">01</span>
            <h2 id="experience-heading" className="section-title">
              {t.title}
            </h2>
          </div>
        </div>

        <div ref={reveal.ref} className={`reveal${reveal.visible ? ' is-visible' : ''}`}>
          <div className="exp-group">
            <span className="mono-label">{t.workSub}</span>
            <div className="exp-table">
              {t.items.map((item) => (
                <article key={item.id} className="exp-row">
                  <div className="exp-row__period">
                    {item.period}
                    {item.location ? ` · ${item.location}` : ''}
                  </div>
                  <div>
                    <h3 className="exp-row__org">{item.company}</h3>
                    <p className="exp-row__role">{item.role}</p>
                  </div>
                  <div>
                    <p className="exp-row__summary">{item.summary}</p>
                    <ul className="tags">
                      {item.focus.map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="exp-group">
            <span className="mono-label">{t.eduSub}</span>
            <div className="exp-table">
              <article className="exp-row">
                <div className="exp-row__period">{profile.educationPeriod || t.eduTag}</div>
                <div>
                  <h3 className="exp-row__org">{t.university}</h3>
                  <p className="exp-row__role">{t.degree}</p>
                </div>
                <div>
                  <p className="exp-row__sub">
                    {t.faculty} · {t.location}
                    {profile.gpa ? ` · ${t.gpaLabel} ${profile.gpa}` : ''}
                  </p>
                  <ul className="tags">
                    {t.courses.map((course) => (
                      <li key={course} className="tag">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

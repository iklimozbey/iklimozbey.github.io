import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LocaleContent, ProjectId, ProjectItem, StackTag } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

interface AboutProps {
  t: LocaleContent['about'];
  projects: ProjectItem[];
  onOpenProject: (id: ProjectId) => void;
}

export function About({ t, projects, onOpenProject }: AboutProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const reveal = useReveal<HTMLDivElement>();

  const allTags: StackTag[] = t.stackGroups.flatMap((g) => g.items);
  const activeTag = selected ? allTags.find((tag) => tag.name === selected) ?? null : null;
  const projectMap = new Map(projects.map((p) => [p.id, p]));

  return (
    <section id="about" className="band" aria-labelledby="about-heading">
      <div className="wrap">
        <div className="section-bar">
          <div className="section-title-group">
            <span className="section-idx">03</span>
            <h2 id="about-heading" className="section-title">
              {t.title}
            </h2>
          </div>
        </div>

        <div ref={reveal.ref} className={`about-grid reveal${reveal.visible ? ' is-visible' : ''}`}>
          <div>
            <p className="about-lead">{t.lead}</p>
            <div className="about-copy">
              {t.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <aside className="stack-box">
            <div className="stack-box__head">
              <span className="mono-label">{t.stackTitle}</span>
            </div>

            {t.stackGroups.map((group) => (
              <div key={group.label} className="stack-row">
                <span className="stack-row__label">{group.label}</span>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <button
                        type="button"
                        className="tag tag--btn"
                        aria-pressed={selected === item.name}
                        onClick={() =>
                          setSelected((prev) => (prev === item.name ? null : item.name))
                        }
                      >
                        {item.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="stack-row">
              <span className="stack-row__label">{t.languagesLabel}</span>
              <span className="stack-langs">{t.languages.join(' · ')}</span>
            </div>

            <div className="stack-ref" aria-live="polite">
              {activeTag ? (
                <>
                  <span className="stack-ref__name">{activeTag.name}:</span>
                  {activeTag.projects?.map((pid) => {
                    const proj = projectMap.get(pid);
                    if (!proj) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        className="stack-ref__link"
                        onClick={() => onOpenProject(pid)}
                      >
                        {proj.index} {proj.title}
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </button>
                    );
                  })}
                  {activeTag.note && <span>{activeTag.note}</span>}
                </>
              ) : (
                <span>{t.stackHint}</span>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

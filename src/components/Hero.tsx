import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { LocaleContent, ProjectId, profile } from '../data/portfolio';

interface HeroProps {
  t: LocaleContent['hero'];
  onOpenProject: (id: ProjectId) => void;
}

export function Hero({ t, onOpenProject }: HeroProps) {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-main">
            <div>
              <p className="hero-main__kicker">{t.kicker}</p>
              <h1 className="hero-main__title">
                Elif İklim
                <br />
                Özbey<span className="hero-main__dot">.</span>
              </h1>
              <p className="hero-main__lead">{t.lead}</p>
            </div>

            <div className="hero-main__actions">
              <a href="#projects" className="btn btn--accent">
                {t.primaryCta}
                <ArrowDown size={14} strokeWidth={2} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn--line">
                <Mail size={14} strokeWidth={1.8} aria-hidden="true" />
                {t.emailCta}
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--line"
                lang="en"
              >
                GitHub
                <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
              </a>
              {profile.cvUrl && (
                <a href={profile.cvUrl} target="_blank" rel="noreferrer" className="btn btn--line">
                  {t.cvCta}
                  <Download size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="hero-side">
            {profile.avatarSrc ? (
              <div className="hero-tile hero-tile--portrait">
                <img src={profile.avatarSrc} alt={profile.fullName} />
              </div>
            ) : (
              <a href="#experience" className="hero-tile hero-tile--link">
                <div className="hero-tile__head">
                  <span className="status-pill">{t.internshipsLabel}</span>
                  <span className="hero-tile__link">
                    {t.internshipsAction}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="hero-tile__title">HAVELSAN · Jotform</p>
                  <p className="hero-tile__sub">{t.internshipsSub}</p>
                </div>
              </a>
            )}

            <div className="hero-split">
              <button
                type="button"
                className="hero-tile hero-tile--card hero-tile--link"
                onClick={() => onOpenProject('atlas')}
              >
                <div className="hero-tile__head">
                  <span className="mono-label">{t.nowLabel}</span>
                  <span className="hero-tile__link">
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <p className="hero-stat">{t.nowTitle}</p>
                  <p className="hero-tile__sub">{t.nowSub}</p>
                </div>
              </button>
              <div className="hero-tile hero-tile--card">
                <span className="mono-label">{t.focusLabel}</span>
                <ul className="hero-list hero-list--muted">
                  {t.focusItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hero-split">
              <a href="#projects" className="hero-tile hero-tile--link">
                <span className="mono-label">{t.projectsLabel}</span>
                <span className="hero-stat">{t.projectsValue}</span>
              </a>
              <div className="hero-tile">
                <span className="mono-label">{t.locationLabel}</span>
                <span className="hero-stat">{t.locationValue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

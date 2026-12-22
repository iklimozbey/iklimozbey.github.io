import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { LocaleContent, ProjectItem } from '../data/portfolio';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  total: number;
  labels: LocaleContent['projects']['drawer'];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectDrawer({
  project,
  total,
  labels,
  onClose,
  onPrev,
  onNext,
}: ProjectDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer">
        <div className="drawer__top">
          <div className="drawer__kicker">
            <strong>
              {project.index} / 0{total}
            </strong>
            <span aria-hidden="true">·</span>
            <span>{project.kind}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="ctrl-btn"
            onClick={onClose}
            aria-label={labels.close}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer__body">
          <h2 id="drawer-title" className="drawer__title">
            {project.title}
          </h2>
          <p className="drawer__sub">{project.subtitle}</p>

          <div className="drawer__media">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="project-shot"
              width={1280}
              height={720}
              decoding="async"
            />
          </div>

          <div className="drawer__meta">
            <div className="drawer__cell">
              <span className="mono-label">{labels.role}</span>
              <span className="drawer__cell-val">{project.role}</span>
            </div>
            <div className="drawer__cell">
              <span className="mono-label">{labels.year}</span>
              <span className="drawer__cell-val">{project.year}</span>
            </div>
            <div className="drawer__cell">
              <span className="mono-label">{labels.repo}</span>
              <span className="drawer__cell-val">{project.repoLabel}</span>
            </div>
          </div>

          <p className="drawer__overview">{project.overview}</p>

          <div className="drawer__block">
            <h3 className="mono-label">{labels.highlights}</h3>
            <ul className="drawer__list">
              {project.highlights.map((item, i) => (
                <li key={item}>
                  <span>0{i + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            {project.footnote && <p className="drawer__footnote">{project.footnote}</p>}
          </div>

          <div className="drawer__block">
            <h3 className="mono-label" style={{ marginBottom: '0.65rem' }}>
              {labels.stack}
            </h3>
            <ul className="tags">
              {project.stack.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="drawer__foot">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn--accent btn--sm"
          >
            <span>
              {labels.openRepo.split('GitHub')[0]}
              <span lang="en">GitHub</span>
              {labels.openRepo.split('GitHub')[1]}
            </span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <div className="drawer__pager">
            <button type="button" className="btn btn--line btn--sm" onClick={onPrev}>
              <ArrowLeft size={13} aria-hidden="true" />
              {labels.prev}
            </button>
            <button type="button" className="btn btn--line btn--sm" onClick={onNext}>
              {labels.next}
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GalleryHorizontalEnd,
  LayoutGrid,
} from 'lucide-react';
import { LocaleContent, ProjectId, ProjectItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

interface ProjectsProps {
  t: LocaleContent['projects'];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onOpenProject: (id: ProjectId) => void;
}

function PlateCard({
  project,
  isActive,
  openLabel,
  onClick,
}: {
  project: ProjectItem;
  isActive?: boolean;
  openLabel: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`plate${isActive ? ' plate--active' : ''}`}
      onClick={onClick}
      aria-label={`${project.title} — ${openLabel}`}
    >
      <div className="plate__media">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="project-shot"
          width={1280}
          height={720}
          draggable={false}
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="plate__body">
        <div className="plate__meta">
          <span>
            <span className="plate__idx">{project.index}</span> · {project.kind}
          </span>
          <span>{project.year}</span>
        </div>
        <h3 className="plate__title">{project.title}</h3>
        <p className="plate__desc">{project.summary}</p>
        <div className="plate__foot">
          <ul className="tags" aria-label="Tech stack">
            {project.stack.slice(0, 3).map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
          <span className="plate__arrow" aria-hidden="true">
            <ArrowUpRight size={14} strokeWidth={2} />
          </span>
        </div>
      </div>
    </button>
  );
}

export function Projects({
  t,
  activeIndex,
  onChangeIndex,
  onOpenProject,
}: ProjectsProps) {
  const [view, setView] = useState<'reel' | 'grid'>('reel');
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(1120);
  const dragStartX = useRef<number | null>(null);
  const capturedPointerId = useRef<number | null>(null);
  const movedDuringDrag = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const reveal = useReveal<HTMLDivElement>();

  const total = t.items.length;

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    setStageWidth(el.clientWidth || 1120);
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setStageWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [view]);

  const step = useCallback(
    (delta: number) => {
      onChangeIndex((activeIndex + delta + total) % total);
    },
    [activeIndex, onChangeIndex, total],
  );

  const getSignedDelta = (index: number) => {
    let d = index - activeIndex;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStartX.current = e.clientX;
    capturedPointerId.current = null;
    movedDuringDrag.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (!movedDuringDrag.current && Math.abs(dx) > 6) {
      movedDuringDrag.current = true;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
        capturedPointerId.current = e.pointerId;
      } catch {
        // ignore if capture is unavailable
      }
    }
    if (movedDuringDrag.current) {
      setDragOffset(dx);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const threshold = 56;
    if (dragOffset < -threshold) {
      step(1);
    } else if (dragOffset > threshold) {
      step(-1);
    }
    if (capturedPointerId.current !== null) {
      try {
        e.currentTarget.releasePointerCapture(capturedPointerId.current);
      } catch {
        // ignore
      }
      capturedPointerId.current = null;
    }
    dragStartX.current = null;
    setDragging(false);
    setDragOffset(0);
    window.setTimeout(() => {
      movedDuringDrag.current = false;
    }, 60);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  const spreadX =
    stageWidth < 680 ? stageWidth * 0.78 : Math.min(390, stageWidth * 0.34);

  return (
    <section id="projects" className="band" aria-labelledby="projects-heading">
      <div className="wrap">
        <div className="section-bar">
          <div>
            <div className="section-title-group">
              <span className="section-idx">01</span>
              <h2 id="projects-heading" className="section-title">
                {t.title}
              </h2>
            </div>
            <p className="section-sub">{t.subtitle}</p>
          </div>

          <div className="view-switch" role="group" aria-label="View mode">
            <button
              type="button"
              className="view-switch__btn"
              aria-pressed={view === 'reel'}
              onClick={() => setView('reel')}
            >
              <GalleryHorizontalEnd size={14} aria-hidden="true" />
              <span>{t.viewReel}</span>
            </button>
            <button
              type="button"
              className="view-switch__btn"
              aria-pressed={view === 'grid'}
              onClick={() => setView('grid')}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>{t.viewGrid}</span>
            </button>
          </div>
        </div>

        <div
          ref={reveal.ref}
          className={`reveal${reveal.visible ? ' is-visible' : ''}`}
        >
          {view === 'reel' ? (
            <div className="wheel">
              <div
                ref={stageRef}
                className={`wheel-stage${dragging ? ' is-dragging' : ''}`}
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label={t.title}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                onKeyDown={handleKeyDown}
              >
                {t.items.map((project, index) => {
                  const rawDelta = getSignedDelta(index);
                  const visualDelta =
                    rawDelta + dragOffset / Math.max(spreadX, 260);
                  const abs = Math.abs(visualDelta);
                  const isFront = index === activeIndex;
                  const hidden = abs > 2.35;

                  const tx = visualDelta * spreadX;
                  const tz = -abs * 150;
                  const ry = visualDelta * -14;
                  const scale = Math.max(0.75, 1 - abs * 0.12);
                  const opacity = hidden ? 0 : Math.max(0.24, 1 - abs * 0.36);
                  const blur = Math.min(2, abs * 0.85);
                  const zIndex = Math.round(30 - abs * 10);

                  return (
                    <div
                      key={project.id}
                      className="wheel-card"
                      style={{
                        transform: `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) scale(${scale})`,
                        opacity,
                        filter: isFront && !dragging ? 'none' : `blur(${blur}px)`,
                        zIndex,
                        pointerEvents: hidden ? 'none' : 'auto',
                      }}
                      aria-hidden={!isFront}
                    >
                      <PlateCard
                        project={project}
                        isActive={isFront}
                        openLabel={t.openLabel}
                        onClick={() => {
                          if (movedDuringDrag.current) return;
                          if (isFront) {
                            onOpenProject(project.id);
                          } else {
                            onChangeIndex(index);
                          }
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="wheel-controls">
                <div className="wheel-nav">
                  <button
                    type="button"
                    className="btn btn--line btn--sm wheel-step"
                    onClick={() => step(-1)}
                    aria-label={t.prevLabel}
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                  </button>
                  <div className="wheel-numerals">
                    {t.items.map((project, idx) => (
                      <button
                        key={project.id}
                        type="button"
                        className="wheel-num"
                        aria-current={idx === activeIndex ? 'true' : undefined}
                        aria-label={`${project.index} — ${project.title}`}
                        onClick={() => onChangeIndex(idx)}
                      >
                        {project.index}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn--line btn--sm wheel-step"
                    onClick={() => step(1)}
                    aria-label={t.nextLabel}
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
                <span className="wheel-hint">{t.dragHint}</span>
              </div>
            </div>
          ) : (
            <div className="plate-grid">
              {t.items.map((project, idx) => (
                <PlateCard
                  key={project.id}
                  project={project}
                  openLabel={t.openLabel}
                  onClick={() => {
                    onChangeIndex(idx);
                    onOpenProject(project.id);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

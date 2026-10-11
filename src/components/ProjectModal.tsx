import { X, ArrowUpRight, ChevronLeft, ChevronRight, ImageIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export type WalkthroughStep = {
  label: string;
  caption: string;
  image?: string;
};

type ProjectModalProps = {
  project: {
    title: string;
    description: string;
    image: string;
    imageStyle?: string;
    tags: string[];
    url: string;
    features?: string[];
    roleContext?: string;
    problem?: string;
    approach?: string;
    outcome?: string;
    walkthrough?: WalkthroughStep[];
  } | null;
  onClose: () => void;
};

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [stepIndex, setStepIndex] = useState(0);
  const steps = project?.walkthrough ?? [];
  const hasWalkthrough = steps.length > 0;
  const currentStep = hasWalkthrough ? steps[stepIndex] : null;

  useEffect(() => {
    setStepIndex(0);
  }, [project?.title]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!hasWalkthrough) return;
      if (e.key === 'ArrowRight') {
        setStepIndex((i) => Math.min(i + 1, steps.length - 1));
      }
      if (e.key === 'ArrowLeft') {
        setStepIndex((i) => Math.max(i - 1, 0));
      }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose, hasWalkthrough, steps.length]);

  if (!project) return null;

  const goPrev = () => setStepIndex((i) => Math.max(i - 1, 0));
  const goNext = () => setStepIndex((i) => Math.min(i + 1, steps.length - 1));

  return (
    <div
      className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="bg-paper w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-mist shadow-tint animate-scale-in">
        <div className="sticky top-0 z-10 bg-paper/95 backdrop-blur-md px-6 py-4 border-b border-mist flex justify-between items-start gap-4">
          <div className="min-w-0 pr-4">
            <h3 id="project-modal-title" className="font-display text-xl sm:text-2xl font-semibold text-ink">
              {project.title}
            </h3>
            {project.roleContext && (
              <p className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-teal">
                {project.roleContext}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-mist rounded-lg transition-colors flex-shrink-0"
            aria-label="Close"
          >
            <X size={20} className="text-[#4a5560]" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {hasWalkthrough && currentStep ? (
            <div className="mb-8">
              <div className="flex items-center justify-between gap-3 mb-3">
                <p className="section-label">Walkthrough</p>
                <p className="text-xs font-medium tabular-nums text-muted-foreground">
                  {stepIndex + 1} / {steps.length}
                </p>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-mist bg-mist/40 aspect-[16/10]">
                {currentStep.image ? (
                  <img
                    key={currentStep.image}
                    src={currentStep.image}
                    alt=""
                    className="w-full h-full object-contain p-2 animate-fade-in"
                  />
                ) : (
                  <div
                    key={currentStep.label}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center animate-fade-in"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/80 border border-[#e2e7ec] flex items-center justify-center text-teal">
                      <ImageIcon size={22} strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-ink mb-1">
                        {currentStep.label}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Visual for this step coming soon
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-teal/80">
                      Step {stepIndex + 1}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={stepIndex === 0}
                  className="p-2.5 rounded-lg border border-[#e2e7ec] bg-white disabled:opacity-35 disabled:cursor-not-allowed hover:border-teal hover:text-teal transition-colors"
                  aria-label="Previous step"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={stepIndex === steps.length - 1}
                  className="p-2.5 rounded-lg border border-[#e2e7ec] bg-white disabled:opacity-35 disabled:cursor-not-allowed hover:border-teal hover:text-teal transition-colors"
                  aria-label="Next step"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="mt-4">
                <p className="font-display text-base font-semibold text-ink mb-1">
                  {currentStep.label}
                </p>
                <p className="text-sm text-[#4a5560] leading-relaxed">
                  {currentStep.caption}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4" role="tablist" aria-label="Walkthrough steps">
                {steps.map((step, i) => (
                  <button
                    key={step.label}
                    type="button"
                    role="tab"
                    aria-selected={i === stepIndex}
                    onClick={() => setStepIndex(i)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                      i === stepIndex
                        ? 'bg-teal text-white'
                        : 'bg-white border border-[#e2e7ec] text-[#4a5560] hover:border-teal hover:text-teal'
                    }`}
                  >
                    {step.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-52 sm:h-64 overflow-hidden mb-6 flex items-center justify-center rounded-xl bg-mist/60 border border-mist">
              <img
                src={project.image}
                alt=""
                className={`${project.imageStyle || 'w-full h-full object-cover'} rounded-xl`}
              />
            </div>
          )}

          <p className="text-[#4a5560] text-base leading-relaxed mb-6">{project.description}</p>

          {(project.roleContext || project.problem || project.approach || project.outcome) && (
            <div className="grid gap-4 mb-6">
              {project.roleContext && (
                <div className="rounded-xl border border-[#ddd6ec] bg-teal-soft/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-1">Role &amp; context</p>
                  <p className="text-ink text-sm font-medium leading-relaxed">{project.roleContext}</p>
                </div>
              )}
              {project.problem && (
                <div className="rounded-xl border border-mist bg-white/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-1">Problem</p>
                  <p className="text-[#4a5560] text-sm leading-relaxed">{project.problem}</p>
                </div>
              )}
              {project.approach && (
                <div className="rounded-xl border border-mist bg-white/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-1">Approach</p>
                  <p className="text-[#4a5560] text-sm leading-relaxed">{project.approach}</p>
                </div>
              )}
              {project.outcome && (
                <div className="rounded-xl border border-mist bg-white/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal mb-1">Outcome</p>
                  <p className="text-[#4a5560] text-sm leading-relaxed">{project.outcome}</p>
                </div>
              )}
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <div className="mb-6">
              <h4 className="font-display font-semibold text-lg mb-3 text-ink">Highlights</h4>
              <ul className="space-y-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-[#4a5560] leading-relaxed">
                    <span className="mt-2 w-1 h-1 rounded-full bg-teal flex-shrink-0" />
                    <span dangerouslySetInnerHTML={{ __html: feature }} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mb-8">
            <h4 className="font-display font-semibold text-lg mb-3 text-ink">Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full sm:w-auto"
          >
            Open project
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;

import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import AsciiGraphicsCanvas from './AsciiGraphicsCanvas';
import IplArchitecturePreview from './IplArchitecturePreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-5">
          <div>
            <p className="text-xs font-medium text-[#64748B]">
              Project {project.number} · {project.stack.join(' · ')} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 text-base leading-relaxed text-[#334155]">{project.summary}</p>

        <div className="mt-6">
          {project.id === 'graphics-editor' ? (
            <AsciiGraphicsCanvas />
          ) : (
            <IplArchitecturePreview />
          )}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">
              Implementation Scope
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569]">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">
              Technical Design Notes
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569]">
              {project.architectureNotes.map((note) => (
                <li key={note} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#64748B]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
          <span className="text-xs text-[#64748B]">Press ESC to close</span>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0"
          >
            View on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

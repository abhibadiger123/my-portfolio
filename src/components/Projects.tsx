
import { useEffect, useId, useRef, useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { projects, type Category, type Project } from "../data/site";

const FILTERS: ("All" | Category)[] = [
  "All",
  "Full Stack",
  "Frontend",
  "AI/ML",
];

// Project repository and demo links
function Links({ p }: { p: Project }) {
  const btn =
    "inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-sm transition-colors hover:border-emerald-400 hover:text-emerald-300";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {p.repo ? (
        <a
          className={btn}
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${p.title} source code on GitHub`}
        >
          <Github size={15} aria-hidden="true" />
          Repository
        </a>
      ) : (
        <span className="text-xs text-mute">
          Repository link not available
        </span>
      )}

      {p.demo && (
        <a
          className={btn}
          href={p.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View live demo of ${p.title}`}
        >
          <ExternalLink size={15} aria-hidden="true" />
          Live Demo
        </a>
      )}
    </div>
  );
}

// Individual project card
function Card({
  p,
  onOpen,
}: {
  p: Project;
  onOpen: () => void;
}) {
  return (
    <article className="flex flex-col rounded-lg border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5">
      <div className="mb-3 flex items-center justify-between gap-3 text-xs">
        <span className="font-mono text-emerald-400">
          {p.status}
        </span>

        <span className="text-right text-mute">
          {p.categories.join(" · ")}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-white">
        {p.title}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">
        {p.summary}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <li
            key={s}
            className="rounded bg-white/5 px-2 py-1 font-mono text-xs text-zinc-300"
          >
            {s}
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onOpen}
        className="mt-5 self-start text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        View Details
        <span className="sr-only"> of {p.title}</span>
      </button>
    </article>
  );
}

// Project details modal
function Modal({
  p,
  onClose,
}: {
  p: Project;
  onClose: () => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-panel p-6 text-zinc-200 shadow-2xl sm:p-8"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-emerald-400">
              {p.status}
            </span>

            <h3
              id={titleId}
              className="mt-2 text-xl font-semibold text-white"
            >
              {p.title}
            </h3>

            <p className="mt-1 text-xs text-mute">
              {p.categories.join(" · ")}
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded p-2 text-mute transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Project Description */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-white">
            About Project
          </h4>

          <p className="mt-2 text-sm leading-relaxed text-mute">
            {p.details}
          </p>
        </div>

        {/* Additional Note */}
        {p.note && (
          <div className="mt-5 rounded-r border-l-2 border-amber-400/70 bg-amber-400/5 py-3 pl-3 pr-3">
            <p className="text-sm leading-relaxed text-amber-200/90">
              {p.note}
            </p>
          </div>
        )}

        {/* Project Features */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-white">
            Key Features
          </h4>

          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-mute">
            {p.features.map((feature, index) => (
              <li key={`${index}-${feature}`}>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-white">
            Technologies Used
          </h4>

          <div className="mt-3 flex flex-wrap gap-2">
            {p.stack.map((technology) => (
              <span
                key={technology}
                className="rounded bg-white/5 px-3 py-1.5 font-mono text-xs text-zinc-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Repository and Demo */}
        <div className="mt-7 border-t border-line pt-5">
          <h4 className="mb-3 text-sm font-semibold text-white">
            Project Links
          </h4>

          <Links p={p} />
        </div>
      </div>
    </div>
  );
}

// Main Projects section
export default function Projects() {
  const [filter, setFilter] =
    useState<(typeof FILTERS)[number]>("All");

  const [open, setOpen] = useState<Project | null>(null);

  const shown = projects.filter(
    (p) =>
      filter === "All" ||
      p.categories.includes(filter)
  );

  return (
    <section aria-label="My Projects">

      {/* Project Category Filters */}
      <div
        role="group"
        aria-label="Filter projects"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-md border px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              filter === f
                ? "border-emerald-400 bg-emerald-400/10 text-emerald-300"
                : "border-line text-mute hover:border-emerald-400/50 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      {shown.length === 0 ? (
        <div className="rounded-lg border border-line bg-panel px-6 py-12 text-center">
          <p className="text-mute">
            No projects in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <Card
              key={p.id}
              p={p}
              onOpen={() => setOpen(p)}
            />
          ))}
        </div>
      )}

      {/* Selected Project Details */}
      {open && (
        <Modal
          key={open.id}
          p={open}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}

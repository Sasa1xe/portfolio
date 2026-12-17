import React, { useMemo, useState } from "react";
import { ArrowUpRight, Github, Search, CheckCircle2, Hammer } from "lucide-react";
import { projects } from "../data/projects.js";

const STATUS = {
  completed: { label: "Completed", Icon: CheckCircle2 },
  "in-progress": { label: "In progress", Icon: Hammer },
};

function ProjectCard({ project, index }) {
  const { name, status, problem, technologies, features, repoUrl } = project;
  const { label, Icon } = STATUS[status] ?? STATUS.completed;

  return (
    <article className="pcard">
      <div className="pcard-top">
        <span className="pcard-index">{String(index + 1).padStart(2, "0")}</span>
        <span className={`pcard-status status-${status}`}>
          <Icon size={12} /> {label}
        </span>
      </div>

      <h3>{name}</h3>

      <div className="pcard-block">
        <span className="pcard-label">Problem it solves</span>
        <p>{problem}</p>
      </div>

      <div className="pcard-block">
        <span className="pcard-label">Technologies</span>
        <div className="project-tech">
          {technologies.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>

      <div className="pcard-block">
        <span className="pcard-label">Key features</span>
        <ul className="pcard-features">
          {features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>

      <a
        className="button button-primary pcard-btn"
        href={repoUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View source code of ${name} on GitHub`}
      >
        <Github size={16} /> View Source Code <ArrowUpRight size={16} />
      </a>
    </article>
  );
}

export default function Projects() {
  const [activeTech, setActiveTech] = useState("All");
  const [query, setQuery] = useState("");

  // Filter chips are generated from the data, most-used technologies first.
  const techFilters = useMemo(() => {
    const counts = new Map();
    projects.forEach((p) =>
      p.technologies.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)),
    );
    const sorted = [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([t]) => t);
    return ["All", ...sorted];
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesTech =
        activeTech === "All" || p.technologies.includes(activeTech);
      const haystack = [p.name, p.problem, ...p.technologies, ...p.features]
        .join(" ")
        .toLowerCase();
      return matchesTech && (!q || haystack.includes(q));
    });
  }, [activeTech, query]);

  const reset = () => {
    setActiveTech("All");
    setQuery("");
  };

  return (
    <>
      <div className="project-toolbar">
        <label className="project-search">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search projects, features or tech..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search projects"
          />
        </label>
        <div className="filter-chips" role="group" aria-label="Filter by technology">
          {techFilters.map((t) => (
            <button
              key={t}
              type="button"
              className={`chip${activeTech === t ? " chip-active" : ""}`}
              aria-pressed={activeTech === t}
              onClick={() => setActiveTech(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <p className="project-count" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      {visible.length ? (
        <div className="project-grid">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="project-empty">
          <p>No projects match your search.</p>
          <button type="button" className="button button-secondary" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}

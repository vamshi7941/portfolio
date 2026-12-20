import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  projects,
  type Project,
  type ProjectCategory,
} from "../data/portfolio";

const categories: ProjectCategory[] = [
  "All",
  "Web Apps",
  "Full-Stack",
  "AI / 3D",
  "Academic",
  "Client Projects",
];

export default function Projects() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const visible =
    category === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === category ||
            project.filters?.includes(category),
        );

  useEffect(() => {
    if (!selected) return;
    const previous = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [selected]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Portfolio / Work
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Things I've <em>Built</em>
          </motion.h1>
          <p>
            A selection of products, platforms, and experiments focused on
            useful experiences.
          </p>
        </div>
      </section>
      <section className="section projects-section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <motion.div layout className="project-grid">
            {visible.map((project) => (
              <motion.article
                layout
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <button
                  className="project-open"
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <div
                    className={`project-thumb bg-gradient-to-br ${project.accent}`}
                  >
                    {project.image ? (
                      <img
                        className="project-thumb-image"
                        src={project.image.src}
                        alt={project.image.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="thumb-browser">
                        <div>
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="thumb-ui">
                          <span />
                          <span />
                          <span />
                          <b />
                        </div>
                      </div>
                    )}
                    <span className="project-number">0{project.id}</span>
                  </div>
                  <div className="project-body">
                    <div className="project-category">{project.category}</div>
                    <h2>{project.title}</h2>
                    <p>{project.description}</p>
                    {project.technologies.length > 0 && (
                      <div className="tech-badges">
                        {project.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </button>
                <div className="project-actions">
                  <button type="button" onClick={() => setSelected(project)}>
                    View Details <ArrowUpRight size={18} />
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.liveLabel ?? "Live Demo"}{" "}
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="project-modal"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <button
              ref={closeRef}
              type="button"
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
            >
              <X />
            </button>
            {selected.image ? (
              <img
                className="modal-image"
                src={selected.image.src}
                alt={selected.image.alt}
              />
            ) : (
              <div
                className={`modal-accent bg-gradient-to-br ${selected.accent}`}
              >
                <div className="modal-icon">&lt;/&gt;</div>
              </div>
            )}
            <div className="modal-content">
              <span>{selected.category}</span>
              <h2 id="project-modal-title">{selected.title}</h2>
              <p>{selected.description}</p>
              <h3>Key highlights</h3>
              <ul>
                {selected.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {selected.technologies.length > 0 && (
                <div className="tech-badges">
                  {selected.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              )}
              <div className="modal-actions">
                {selected.liveUrl && (
                  <a
                    className="button button-primary"
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {selected.liveLabel ?? "Live Demo"}{" "}
                    <ExternalLink size={17} />
                  </a>
                )}
                <button
                  type="button"
                  className="button button-muted"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
                {selected.githubUrl && (
                  <a
                    className="button button-outline-dark"
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}

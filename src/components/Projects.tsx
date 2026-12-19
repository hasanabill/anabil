"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiArrowUpRight, FiMinus, FiPlus, FiX } from "react-icons/fi";
import { projects } from "@/data/projects";

const covers = ["/carescape.svg", "/vector-power.svg"];

export default function Projects() {
  const [expanded, setExpanded] = useState(false);
  const [project, setProject] = useState(projects[0]);
  const dialog = useRef<HTMLDialogElement>(null);

  function showDetails(item: typeof project) {
    setProject(item);
    dialog.current?.showModal();
  }

  return (
    <section id="projects" className="block-section">
      <div className="work-heading">
        <h2>Selected work<span>.</span></h2>
        <button
          className="text-action"
          aria-expanded={expanded}
          aria-controls="more-projects"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Show featured" : `View all (${projects.length})`}
          {expanded ? <FiMinus /> : <FiPlus />}
        </button>
      </div>
      <div className="featured">
        {projects.slice(0, covers.length).map((item, index) => (
          <button
            key={item.title}
            className="project"
            aria-haspopup="dialog"
            onClick={() => showDetails(item)}
          >
            <span className="cover">
              <Image src={covers[index]} alt="" width={800} height={490} />
            </span>
            <span className="project-meta">
              <span>
                <strong>{item.title}</strong>
                <span className="muted">{item.category}</span>
              </span>
              <FiArrowUpRight />
            </span>
          </button>
        ))}
      </div>
      <div id="more-projects" hidden={!expanded}>
        {projects.slice(covers.length).map((item) => (
          <button
            className="project project-meta"
            key={item.title}
            aria-haspopup="dialog"
            onClick={() => showDetails(item)}
          >
            <span>
              <strong>{item.title}</strong>
              <span className="muted">{item.category}</span>
            </span>
            <FiArrowUpRight />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="case-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="case">
          <div className="work-heading">
            <p className="label">{project.date}</p>
            <button className="icon-button" aria-label="Close project" onClick={() => dialog.current?.close()}>
              <FiX />
            </button>
          </div>
          <h2 id="case-title">{project.title}</h2>
          <p>{project.description}</p>
          <ul>
            {project.highlights.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <div className="tags">
            {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
          </div>
        </div>
      </dialog>
    </section>
  );
}

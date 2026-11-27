import Image from "next/image";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { projects, repoUrl } from "@/data/profile";
import { reveal } from "./reveal";

export default function Projects() {
  return (
    <section className="container-fluid project-section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="project-heading" data-reveal="">
          My Recent <strong className="purple">Works</strong>
        </h2>
        <p style={{ color: "white" }}>Here are a few projects I&apos;ve worked on recently.</p>

        <div className="row" style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((p, i) => (
            <div key={p.repo} className="col-md-4 project-card" {...reveal(i % 3, 120)}>
              <article className="card project-card-view">
                <Image
                  className="card-img-top"
                  src={p.image}
                  alt={`${p.title} GitHub repository preview`}
                  sizes="(max-width: 767px) 100vw, 33vw"
                />
                <div className="card-body">
                  <h3 className="card-title h5">{p.title}</h3>
                  <p className="card-text" style={{ textAlign: "justify" }}>
                    {p.description}
                  </p>
                  <p className="project-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="project-tag">
                        {t}
                      </span>
                    ))}
                  </p>
                  <div className="project-actions">
                    <a
                      className="btn btn-primary"
                      href={repoUrl(p.repo)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} source code on GitHub`}
                    >
                      <BsGithub /> &nbsp;GitHub
                    </a>
                    {p.demoLink ? (
                      <a
                        className="btn btn-primary"
                        href={p.demoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} live demo`}
                      >
                        <CgWebsite /> &nbsp;Demo
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { experience, education, type TimelineItem } from "@/data/profile";
import { reveal } from "./reveal";

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <>
      {items.map((it, i) => (
        <article className="resume-item" key={`${it.org}-${it.title}`} {...reveal(i, 120)}>
          <h4 className="resume-title">{it.title}</h4>
          <p className="resume-org">
            <strong className="purple">{it.org}</strong>
            <span className="resume-meta">
              {it.period}
              {it.place ? ` · ${it.place}` : ""}
            </span>
          </p>
          {it.detail ? <p className="resume-detail">{it.detail}</p> : null}
          {it.points ? (
            <ul>
              {it.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </>
  );
}

export default function Experience() {
  return (
    <section className="container-fluid experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="project-heading" data-reveal="">
          Experience &amp; <strong className="purple">Education</strong>
        </h2>

        <div className="row resume">
          <div className="col-md-6 resume-left">
            <h3 className="resume-title">Experience</h3>
            <Timeline items={experience} />
          </div>
          <div className="col-md-6 resume-right">
            <h3 className="resume-title">Education</h3>
            <Timeline items={education} />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ImPointRight } from "react-icons/im";
import laptopImg from "@/assets/about.png";
import { hobbies, profile } from "@/data/profile";
import Techstack from "./Techstack";
import Toolstack from "./Toolstack";
import GithubCalendar from "./GithubCalendar";
import { reveal } from "./reveal";

function AboutCard() {
  return (
    <div className="card quote-card-view">
      <div className="card-body">
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I&apos;m <span className="purple">{profile.name}</span> from{" "}
            <span className="purple">{profile.location}</span>. I&apos;m a{" "}
            <span className="purple">{profile.jobTitle}</span> who enjoys building
            reliable products and learning new technologies. I completed my Bachelor of
            Science (BSc) in <span className="purple">Computer Science</span> from{" "}
            <span className="purple">BRAC University</span>. I firmly believe that{" "}
            <span className="purple">Persistence</span> and{" "}
            <span className="purple">Determination</span> are necessary for Success.
            <br />
            <br />
            Outside of coding, I enjoy:
          </p>

          <ul>
            {hobbies.map((h) => (
              <li className="about-activity" key={h.label}>
                <ImPointRight /> {h.label} {h.emoji}
              </li>
            ))}
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>Endeavour is its own Reward.</p>
          <footer className="blockquote-footer">Lion El&apos;Johnson</footer>
        </blockquote>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section className="container-fluid about-section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="row" style={{ justifyContent: "center", padding: "10px" }}>
          <div className="col-md-7" {...reveal(0, 0, { paddingTop: "30px", paddingBottom: "50px" })}>
            <h2 id="about-title" className="h1" style={{ fontSize: "2.1em", paddingBottom: "4px" }}>
              Know Who <strong className="purple">I&apos;M</strong>
            </h2>
            <AboutCard />
          </div>

          <div className="col-md-5 about-img" {...reveal(1, 150, { paddingTop: "120px", paddingBottom: "50px" })}>
            <Image src={laptopImg} alt="Illustration of a developer at a desk" className="img-fluid" />
          </div>
        </div>

        <h2 className="project-heading" data-reveal="">
          My <strong className="purple">Development</strong> Environment
        </h2>
        <Toolstack />

        <h2 className="project-heading" id="skills" data-reveal="">
          Professional <strong className="purple">Skills & Abilities</strong>
        </h2>
        <Techstack />

        <div className="row code-days" {...reveal(0, 0, { justifyContent: "center", paddingBottom: "10px", color: "white" })}>
          <h2 className="project-heading pb-4" style={{ paddingBottom: "20px" }}>
            Days I <strong className="purple">Code</strong>
          </h2>
          <GithubCalendar />
        </div>
      </div>
    </section>
  );
}

import { AiOutlineDownload } from "react-icons/ai";
import { profile } from "@/data/profile";
import { reveal } from "./reveal";

export default function Resume() {
  return (
    <section className="container-fluid resume-section" id="resume" aria-labelledby="resume-title">
      <div className="row" style={{ justifyContent: "center", position: "relative" }}>
        <h2 id="resume-title" className="h1 text-white" data-reveal="">
          My Resume
        </h2>
      </div>

      <div className="row" {...reveal(0, 0, { justifyContent: "center", paddingTop: "10px", paddingBottom: "10px" })}>
        <iframe
          src={`${profile.resumePdf}#navpanes=0&view=FitH`}
          title={`${profile.name} resume`}
          loading="lazy"
          className="resume-frame"
        />
      </div>

      <div className="row" style={{ justifyContent: "center", position: "relative" }}>
        <a
          className="btn btn-primary resume-download"
          href={profile.resumePdf}
          download={profile.resumeFileName}
        >
          <AiOutlineDownload />
          Download CV
        </a>
      </div>
    </section>
  );
}

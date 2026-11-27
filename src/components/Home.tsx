import Image from "next/image";
import homeLogo from "@/assets/home-main.svg";
import { profile } from "@/data/profile";
import TiltAvatar from "./TiltAvatar";
import SocialLinks from "./SocialLinks";
import { reveal } from "./reveal";
import Type from "./Type";

export default function Home() {
  return (
    <section id="home" aria-label="Introduction">
      <div className="container-fluid home-section">
        <div className="container home-content">
          <div className="row">
            <div className="col-md-7 home-header">
              <p style={{ paddingBottom: 15 }} className="h1 heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-label="waving hand">
                  👋🏻
                </span>
              </p>

              <h1 className="heading-name">
                I&apos;M
                <strong className="main-name"> {profile.displayName}</strong>
              </h1>

              <div style={{ padding: 30, paddingLeft: 50, textAlign: "left" }}>
                <p className="h1">I&apos;M Into</p> <Type />
              </div>
            </div>

            <div className="col-md-5" style={{ paddingBottom: 20 }}>
              <Image
                src={homeLogo}
                alt="Illustration of a developer at work"
                className="img-fluid"
                style={{ maxHeight: "450px", height: "auto" }}
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid home-about-section" id="intro">
        <div className="container">
          <div className="row intro-row">
            <div className="col-md-8 home-about-description">
              <h2 className="h1" {...reveal(0, 0, { fontSize: "2.6em" })}>
                LET ME <span className="purple"> INTRODUCE </span> MYSELF
              </h2>

              <p className="home-about-body" {...reveal(1, 120)}>
                I&apos;m a Software Developer who loves transforming ideas into reliable,
                scalable products. Over time, I&apos;ve explored several technologies
                and found my passion in building smart systems and intuitive user
                experiences.
                <br />
                <br />
                I&apos;m proficient in
                <i>
                  <b className="purple"> JavaScript, Dart, Python and Java </b>
                </i>
                and I enjoy working across both backend and frontend stacks.
                <br />
                <br />
                My key areas of interest include developing
                <i>
                  <b className="purple">
                    {" "}
                    Web Applications, Android Applications, Cross Platform Solutions,{" "}
                  </b>
                </i>
                and exploring new ways to integrate AI into real world systems.
                <br />
                <br />
                Whenever possible, I love building projects with
                <b className="purple"> Flutter</b>,
                <b className="purple"> Flask</b>,
                <b className="purple"> Spring Boot</b> and
                <b className="purple"> Next.js</b>.
              </p>
            </div>

            <div className="col-md-4 myAvtar" {...reveal(2, 120)}>
              <TiltAvatar />

              <div className="home-about-social about-social">
                <h2 className="h1">Find Me On</h2>
                <p>
                  Feel free to <span className="purple">connect </span>with me
                </p>
                <SocialLinks />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

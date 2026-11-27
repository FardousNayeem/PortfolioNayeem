import { AiOutlineArrowUp } from "react-icons/ai";
import { navSections, profile } from "@/data/profile";
import { socials } from "./SocialLinks";
import CopyEmail from "./CopyEmail";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row footer-main">
          <div className="col-md-5 footer-brand">
            <a href="#home" className="footer-logo" aria-label="Back to top">
              {profile.initials}
            </a>
            <p className="footer-name">{profile.name}</p>
            <p className="footer-tagline">
              {profile.tagline}
            </p>
          </div>

          <nav className="col-12 col-md-3 footer-col" aria-label="Footer navigation">
            <p className="footer-heading">Explore</p>
            <ul className="footer-links">
              {navSections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-12 col-md-4 footer-col">
            <p className="footer-heading">Connect</p>
            <p className="footer-contact">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail />
              <br />
              {profile.location}
            </p>
            <ul className="footer-social">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={`${profile.name} on ${label}`}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer me" } : {})}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            Copyright © {new Date().getFullYear()} <span className="purple">{profile.name}</span>.
            All rights reserved.
          </p>
          <a href="#home" className="footer-top-link">
            Back to top <AiOutlineArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

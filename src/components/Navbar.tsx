"use client";

import { useEffect, useRef, useState } from "react";
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineFundProjectionScreen,
  AiOutlineMail,
} from "react-icons/ai";
import { BsBriefcase } from "react-icons/bs";
import { CgFileDocument } from "react-icons/cg";
import type { IconType } from "react-icons";

import Logo from "./Logo";
import { navSections } from "@/data/profile";

const icons: Record<(typeof navSections)[number]["id"], IconType> = {
  home: AiOutlineHome,
  about: AiOutlineUser,
  experience: BsBriefcase,
  projects: AiOutlineFundProjectionScreen,
  resume: CgFileDocument,
  contact: AiOutlineMail,
};

export default function Navbar() {
  const [expanded, setExpanded] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("home");

  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setSolid(y >= 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Written straight to the DOM so scrolling does not re-render the navbar.
      progressRef.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Highlight the section that crosses the middle band of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const s of navSections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const close = () => setExpanded(false);

  return (
    <nav
      className={`navbar navbar-expand-md fixed-top${solid ? " sticky" : ""}`}
      aria-label="Main navigation"
    >
      <div className="container">
        <a href="#home" className="navbar-brand d-flex" onClick={close} aria-label="Back to top">
          <Logo />
        </a>

        <button
          type="button"
          className={`navbar-toggler${expanded ? "" : " collapsed"}`}
          aria-controls="main-nav"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div id="main-nav" className={`navbar-collapse collapse${expanded ? " show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            {navSections.map(({ id, label }) => {
              const Icon = icons[id];
              return (
                <li className="nav-item" key={id}>
                  <a
                    href={`#${id}`}
                    className={`nav-link${active === id ? " active" : ""}`}
                    aria-current={active === id ? "true" : undefined}
                    onClick={close}
                  >
                    <Icon style={{ marginBottom: "2px" }} /> {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
    </nav>
  );
}

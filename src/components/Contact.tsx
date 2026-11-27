"use client";

import { useState, type FormEvent } from "react";
import { AiOutlineSend } from "react-icons/ai";
import { profile } from "@/data/profile";
import { reveal } from "./reveal";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = `subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body.trim())}`;
    window.location.href = `mailto:${profile.email}?${q}`;
  };

  return (
    <section className="container-fluid contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="project-heading" data-reveal="">
          Get In <strong className="purple">Touch</strong>
        </h2>
        <p style={{ color: "white" }}>
          Have a question or an opportunity? Send me a message and it will open in your mail app.
        </p>
        <p className="contact-direct">
          Or reach me directly at{" "}
          <a href={`mailto:${profile.email}`} className="purple">
            {profile.email}
          </a>
          <CopyEmail />
        </p>

        <form className="contact-form" onSubmit={onSubmit} {...reveal(1, 120)}>
          <label htmlFor="contact-subject">Subject</label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What is this about?"
            maxLength={150}
            required
          />

          <label htmlFor="contact-body">Message</label>
          <textarea
            id="contact-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your message here..."
            rows={7}
            required
          />

          <button type="submit" className="btn btn-primary contact-submit">
            <AiOutlineSend />
            Send Mail
          </button>
        </form>
      </div>
    </section>
  );
}

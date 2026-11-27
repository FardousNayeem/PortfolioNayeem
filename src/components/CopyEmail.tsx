"use client";

import { useEffect, useRef, useState } from "react";
import { AiOutlineCopy, AiOutlineCheck } from "react-icons/ai";
import { profile } from "@/data/profile";

async function copy(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Clipboard API is unavailable on plain http (e.g. a LAN preview).
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
}

export default function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const onClick = async () => {
    try {
      await copy(profile.email);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <button
        type="button"
        className={`copy-email ${className}`}
        onClick={onClick}
        aria-label={`Copy email address ${profile.email}`}
        title="Copy email"
      >
        {copied ? <AiOutlineCheck /> : <AiOutlineCopy />}
      </button>
      {/* span, not div: this renders inside <p> elements */}
      <span className={`toast-pill${copied ? " toast-pill--show" : ""}`} role="status" aria-live="polite">
        {copied ? "Email copied to clipboard" : ""}
      </span>
    </>
  );
}

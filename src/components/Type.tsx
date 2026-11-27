"use client";

import Typewriter from "typewriter-effect";
import { profile } from "@/data/profile";

export default function Type() {
  return (
    <Typewriter
      options={{
        strings: profile.interests,
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

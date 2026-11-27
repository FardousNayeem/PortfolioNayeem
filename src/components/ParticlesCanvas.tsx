"use client";

import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

const init = async (engine: Engine) => {
  await loadSlim(engine);
};

const options: ISourceOptions = {
  fullScreen: { enable: true, zIndex: 0 },
  detectRetina: true,
  fpsLimit: 60,
  particles: {
    number: { value: 200, density: { enable: true } },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: {
      value: { min: 0.05, max: 0.5 },
      animation: { enable: true, speed: 1, sync: false },
    },
    size: { value: 1.5 },
    move: {
      enable: true,
      direction: "right",
      speed: 0.05,
      outModes: { default: "out" },
    },
    links: { enable: false },
  },
  interactivity: {
    events: { onClick: { enable: true, mode: "push" } },
    modes: { push: { quantity: 1 } },
  },
};

export default function ParticlesCanvas() {
  return (
    <ParticlesProvider init={init}>
      <Particles id="tsparticles" options={options} />
    </ParticlesProvider>
  );
}

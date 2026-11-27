import type { CSSProperties } from "react";

// Props for an element that fades up when scrolled into view (see ScrollReveal).
// `index` staggers items in a grid; `step` is the gap between them in ms.
export function reveal(index = 0, step = 70, style?: CSSProperties) {
  return {
    "data-reveal": "",
    style: { ...style, "--reveal-delay": `${index * step}ms` } as CSSProperties,
  };
}

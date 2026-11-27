import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "portfolio-bot": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        model: string;
        knowledge: string;
        position?: "left" | "right";
      };
    }
  }
}

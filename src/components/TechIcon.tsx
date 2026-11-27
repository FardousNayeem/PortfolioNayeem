import Image, { type StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import { reveal } from "./reveal";

export type Tech = { name: string; img?: StaticImageData; Icon?: IconType; color?: string };

export default function TechGrid({ items }: { items: Tech[] }) {
  return (
    <ul className="row tech-grid" style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {items.map(({ name, img, Icon, color }, i) => (
        <li key={name} className="col-4 col-md-2 tech-icons" {...reveal(i % 8, 60)}>
          {img ? (
            <Image src={img} alt="" className="tech-icon-images" />
          ) : Icon ? (
            <Icon fontSize="24px" color={color} aria-hidden="true" />
          ) : null}
          <span className="tech-icons-text">{name}</span>
        </li>
      ))}
    </ul>
  );
}

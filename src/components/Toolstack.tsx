import EndeavourOS from "@/assets/tech/EndeavourOS.png";
import Firefox from "@/assets/tech/Firefox.svg";
import VSCodium from "@/assets/tech/VSCodium.svg";
import { SiClaudecode } from "react-icons/si";
import { AiFillOpenAI } from "react-icons/ai";
import TechGrid, { type Tech } from "./TechIcon";

const tools: Tech[] = [
  { name: "EndeavourOS", img: EndeavourOS },
  { name: "Firefox", img: Firefox },
  { name: "VSCodium", img: VSCodium },
  { name: "Claude Code", Icon: SiClaudecode, color: "#D97757" },
  { name: "Codex", Icon: AiFillOpenAI },
];

export default function Toolstack() {
  return <TechGrid items={tools} />;
}

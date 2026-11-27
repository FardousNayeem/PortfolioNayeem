import {
  SiDart, SiFlutter, SiFlask, SiDjango, SiSpringboot, SiExpress, SiNextdotjs, SiBootstrap,
  SiSqlite, SiMysql, SiPhp, SiVmware, SiPandas, SiScikitlearn, SiPytorch, SiHuggingface,
  SiLangchain, SiLinux, SiArduino,
} from "react-icons/si";
import { BsBarChartFill } from "react-icons/bs";
import { RiRobot2Line } from "react-icons/ri";

import Python from "@/assets/tech/Python.svg";
import Javascript from "@/assets/tech/Javascript.svg";
import Typescript from "@/assets/tech/Typescript.svg";
import Java from "@/assets/tech/Java.svg";
import ReactIcon from "@/assets/tech/React.svg";
import SQL from "@/assets/tech/SQL.svg";
import Firebase from "@/assets/tech/Firebase.svg";
import Mongo from "@/assets/tech/Mongo.svg";
import Git from "@/assets/tech/Git.svg";
import Node from "@/assets/tech/Node.svg";
import Redis from "@/assets/tech/Redis.svg";
import Docker from "@/assets/tech/Docker.svg";
import Tailwind from "@/assets/tech/Tailwind.svg";
import MUI from "@/assets/tech/MUI.svg";
import Postman from "@/assets/tech/Postman.svg";
import TechGrid, { type Tech } from "./TechIcon";

const stack: Tech[] = [
  // Languages
  { name: "Python", img: Python },
  { name: "JavaScript", img: Javascript },
  { name: "TypeScript", img: Typescript },
  { name: "Java", img: Java },
  { name: "Dart", Icon: SiDart },
  { name: "PHP", Icon: SiPhp },
  // Frameworks
  { name: "Flutter", Icon: SiFlutter },
  { name: "Spring Boot", Icon: SiSpringboot },
  { name: "Django", Icon: SiDjango },
  { name: "Flask", Icon: SiFlask },
  { name: "React", img: ReactIcon },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Node.js", img: Node },
  { name: "Express", Icon: SiExpress },
  { name: "Bootstrap", Icon: SiBootstrap },
  { name: "TailwindCSS", img: Tailwind },
  { name: "MaterialUI", img: MUI },
  // Data
  { name: "PostgreSQL", img: SQL },
  { name: "MySQL", Icon: SiMysql },
  { name: "SQLite", Icon: SiSqlite },
  { name: "Firebase", img: Firebase },
  { name: "MongoDB", img: Mongo },
  { name: "Redis", img: Redis },
  // AI & data tools
  { name: "PyTorch", Icon: SiPytorch },
  { name: "Scikit-learn", Icon: SiScikitlearn },
  { name: "Pandas", Icon: SiPandas },
  { name: "Hugging Face", Icon: SiHuggingface },
  { name: "LangChain", Icon: SiLangchain },
  { name: "Power BI", Icon: BsBarChartFill },
  // Tools
  { name: "Git", img: Git },
  { name: "Docker", img: Docker },
  { name: "Postman", img: Postman },
  { name: "Linux", Icon: SiLinux },
  { name: "VM", Icon: SiVmware },
  { name: "Arduino", Icon: SiArduino },
  { name: "LM Studio", Icon: RiRobot2Line },
];

export default function Techstack() {
  return <TechGrid items={stack} />;
}

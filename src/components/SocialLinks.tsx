import { AiFillGithub, AiOutlineMail, AiOutlineFacebook, AiFillRedditSquare } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/profile";

export const socials = [
  { href: profile.github, label: "GitHub", Icon: AiFillGithub },
  { href: profile.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  { href: profile.facebook, label: "Facebook", Icon: AiOutlineFacebook },
  { href: profile.reddit, label: "Reddit", Icon: AiFillRedditSquare },
  { href: `mailto:${profile.email}`, label: "Email", Icon: AiOutlineMail },
];

export default function SocialLinks() {
  return (
    <ul className="home-about-social-links">
      {socials.map(({ href, label, Icon }) => (
        <li className="social-icons" key={label}>
          <a
            href={href}
            aria-label={`${profile.name} on ${label}`}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer me" } : {})}
            className="icon-colour home-social-icons"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

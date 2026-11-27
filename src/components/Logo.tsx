import { profile } from "@/data/profile";

export default function Logo() {
  return (
    <svg
      className="logo"
      viewBox="0 0 120 64"
      role="img"
      aria-label={`${profile.name} logo`}
    >
      <text
        x="60"
        y="54"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="62"
        fill="#cd5ff8"
      >
        {profile.initials}
      </text>
    </svg>
  );
}

"use client";

import dynamic from "next/dynamic";
import { profile } from "@/data/profile";

const Calendar = dynamic(
  () => import("react-github-calendar").then((m) => m.GitHubCalendar),
  { ssr: false, loading: () => <div style={{ minHeight: 260 }} /> }
);

export default function GithubCalendar() {
  return (
    <div className="calendar-wrap">
      <Calendar
        username={profile.githubUser}
        blockSize={30}
        blockMargin={10}
        fontSize={20}
        colorScheme="dark"
        theme={{ light: ["#ebedf0", "#c084f5"], dark: ["#161b22", "#c084f5"] }}
      />
    </div>
  );
}

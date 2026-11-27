import { education, experience, hobbies, profile, projects, repoUrl, skillGroups } from "@/data/profile";

// Knowledge for the Portfolio Bot chatbot, generated from the site's own data at
// build time so the bot always matches the page.
export const dynamic = "force-static";

export function GET() {
  return Response.json({
    name: profile.name,
    firstName: profile.shortName,
    initials: profile.initials,
    aliases: profile.aliases,
    title: profile.jobTitle,
    summary: profile.description,
    location: profile.location,
    email: profile.email,
    resumeUrl: profile.resumePdf,
    links: [
      { label: "GitHub", url: profile.github },
      { label: "LinkedIn", url: profile.linkedin },
      { label: "Facebook", url: profile.facebook },
      { label: "Reddit", url: profile.reddit },
    ],
    sections: {
      about: "#about",
      skills: "#skills",
      experience: "#experience",
      projects: "#projects",
      resume: "#resume",
      contact: "#contact",
    },
    experience,
    education,
    projects: projects.map((p) => ({
      title: p.title,
      description: p.description,
      tags: p.tags,
      url: repoUrl(p.repo),
      ...("demoLink" in p && p.demoLink ? { demo: p.demoLink } : {}),
    })),
    skills: skillGroups,
    hobbies: hobbies.map((h) => h.label),
    site: `This portfolio is built with Next.js and exported as static files. I'm Portfolio Bot, a small Transformer model that runs in your browser.`,
  });
}

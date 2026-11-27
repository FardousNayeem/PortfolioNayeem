import type { Metadata, Viewport } from "next";
import { PT_Mono } from "next/font/google";
import Script from "next/script";
import "@/styles/bootstrap.scss";
import "./globals.css";
import { SITE_URL, profile, projects, repoUrl } from "@/data/profile";

const ptMono = PT_Mono({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-pt-mono",
});

const title = `${profile.name} | Portfolio`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: profile.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.name} Portfolio`,
    title,
    description: profile.description,
    locale: "en_US",
    firstName: profile.firstName,
    username: profile.githubUser,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#140f23",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      alternateName: "FardousNayeem",
      url: SITE_URL,
      email: `mailto:${profile.email}`,
      jobTitle: profile.jobTitle,
      description: profile.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      alumniOf: profile.schools.map((name, i) => ({
        "@type": i === 0 ? "CollegeOrUniversity" : "EducationalOrganization",
        name,
      })),
      knowsAbout: profile.knowsAbout,
      sameAs: [profile.github, profile.linkedin, profile.facebook],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: title,
      inLanguage: "en",
      mainEntity: { "@id": `${SITE_URL}/#person` },
      hasPart: projects.map((p) => ({
        "@type": "SoftwareSourceCode",
        name: p.title,
        description: p.description,
        codeRepository: repoUrl(p.repo),
        author: { "@id": `${SITE_URL}/#person` },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={ptMono.variable} suppressHydrationWarning>
      <body>
        {/* Runs before paint so revealable content starts hidden without a flash.
            Falls back to showing everything if the reveal script never loads. */}
        <Script id="reveal-init" strategy="beforeInteractive">
          {"if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.setAttribute('data-reveal-on','');setTimeout(function(){if(!window.__revealReady)d.removeAttribute('data-reveal-on')},4000)}"}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}

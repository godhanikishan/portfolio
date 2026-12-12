import type { Metadata } from "next";
import { Big_Shoulders, Martian_Mono, Mona_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import { education, profile, siteUrl } from "@/content/profile";
import "./globals.css";

// Decides before first paint whether the intro loader plays: home page, first visit of a session, motion allowed.
const introScript = `try{if(location.pathname==="/"&&!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro")}catch(e){}`;

const mona = Mona_Sans({ variable: "--font-mona", subsets: ["latin"] });
const martian = Martian_Mono({ variable: "--font-martian", subsets: ["latin"] });
const shoulders = Big_Shoulders({ variable: "--font-shoulders", subsets: ["latin"], weight: "800" });

const title = `${profile.name} · ${profile.role} · React & Next.js`;

const description =
  "Frontend developer in Ahmedabad, India, open to remote roles or on-site in Ahmedabad. I build fast, accessible product UI with React, Next.js and TypeScript.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

// Structured data: tells search engines this site is about one person and what they do.
const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
  sameAs: [profile.links.linkedin, profile.links.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Accessibility", "Design systems", "Web performance"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${mona.variable} ${martian.variable} ${shoulders.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-svh font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[300] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:font-semibold focus:text-bg"
        >
          Skip to content
        </a>
        <noscript>
          <style>
            {
              ".js-reveal{visibility:visible!important}.rv{opacity:1!important;transform:none!important}.rw .wd{transform:none!important}"
            }
          </style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

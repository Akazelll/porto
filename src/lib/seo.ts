import type { Metadata } from "next";
import type { Project } from "@/features/projects";

export const SITE_URL = "https://adamxraga.cv";
export const SITE_NAME = "Adam Raga";
export const SITE_TITLE = "Adam Raga · Full Stack Developer";
export const SITE_DESCRIPTION =
  "Adam Raga (Akazelll), Full Stack Developer in Semarang, Indonesia and Head Division Developer at Bengkel Koding (UDINUS). Building fast, maintainable web apps with Next.js, TypeScript, and Laravel.";

export const SAME_AS_URLS = [
  "https://github.com/Akazelll",
  "https://www.linkedin.com/in/adamxraga",
] as const;

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const personEntity = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Adam Raga",
  alternateName: ["Akazelll", "Raga", "adamxraga"],
  url: SITE_URL,
  image: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/profilepicture.jpg`,
  },
  email: "mailto:adamxraga@gmail.com",
  jobTitle: "Full Stack Developer",
  description: SITE_DESCRIPTION,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Central Java",
    addressCountry: "ID",
  },
  worksFor: {
    "@type": "Organization",
    name: "Bengkel Koding",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Dian Nuswantoro",
  },
  sameAs: [...SAME_AS_URLS],
  knowsAbout: [
    "Full Stack Web Development",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "Laravel",
    "PHP",
    "MySQL",
    "PostgreSQL",
  ],
};

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personEntity,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_TITLE,
        alternateName: ["Raga's Portfolio", "Akazelll Portfolio"],
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": PERSON_ID },
      },
    ],
  };
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_TITLE }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildProjectJsonLd(project: Project) {
  const url = `${SITE_URL}/projects/${project.slug}`;
  const hasRepo = Boolean(project.repoLink && project.repoLink !== "#");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": hasRepo ? "SoftwareSourceCode" : "CreativeWork",
        "@id": `${url}#work`,
        url,
        name: project.title,
        description: project.description,
        image: `${SITE_URL}${project.image}`,
        author: { "@id": PERSON_ID },
        keywords: project.technologies.join(", "),
        ...(hasRepo ? { codeRepository: project.repoLink } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}

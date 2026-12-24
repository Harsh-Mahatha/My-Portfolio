import { projects } from "./data/projects.js";

const description = "Harsh Mahatha is a full stack developer in New Delhi. Explore his work across web development, games and interactive experiences.";
const pages = [
  { path: "/", title: "Harsh Mahatha | Full Stack Developer", description, image: "/Images/valley/valley.webp" },
  { path: "/about", title: "About Harsh Mahatha | Full Stack Developer", description: "Meet Harsh Mahatha, a full stack developer in New Delhi. Follow his journey from game development to building web applications.", image: "/Images/valley/pixels.webp" },
  { path: "/projects", title: "Projects | Harsh Mahatha", description: "Explore Harsh Mahatha's web applications, interactive sites and games, including invoicing software, SaaS Bazaar and Captain Cliffs.", image: "/Images/projects/online-invoicing.webp" },
  { path: "/contact", title: "Contact Harsh Mahatha | Full Stack Developer", description: "Get in touch with Harsh Mahatha about web development, creative collaboration and software projects.", image: "/Images/valley/dusk.webp" },
  ...projects.map(project => ({
    path: "/projects/" + project.id,
    title: project.title + " | Harsh Mahatha",
    description: project.description,
    image: "/Images/projects/" + project.id + ".webp",
    project,
  })),
];

export const seoPages = pages;
export const findSeoPage = path => pages.find(page => page.path === path);

export function siteOrigin(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.origin : "";
  } catch {
    return "";
  }
}

export function seoSchema(page, origin) {
  const person = {
    "@type": "Person", "@id": origin + "/#person", name: "Harsh Mahatha",
    jobTitle: "Full Stack Developer", homeLocation: { "@type": "Place", name: "New Delhi, India" },
    url: origin + "/",
    sameAs: ["https://github.com/Harsh-Mahatha", "https://www.linkedin.com/in/harshmahatha/"],
  };
  const webPage = {
    "@type": "WebPage", "@id": origin + page.path + "#webpage",
    url: origin + page.path, name: page.title, description: page.description,
    isPartOf: { "@type": "WebSite", "@id": origin + "/#website" },
    author: { "@id": origin + "/#person" },
  };
  const graph = [person, { "@type": "WebSite", "@id": origin + "/#website", name: "Harsh Mahatha", url: origin + "/" }, webPage];
  if (page.project) graph.push({
    "@type": "CreativeWork", name: page.project.title, description: page.project.description,
    url: origin + page.path, image: origin + page.image,
    creator: { "@id": origin + "/#person" },
  });
  return { "@context": "https://schema.org", "@graph": graph };
}

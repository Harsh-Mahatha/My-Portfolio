import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { findSeoPage, seoSchema } from "../../seo";

const origin = "https://www.harshcreates.in";

function setMeta(attribute, key, content) {
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.append(node);
  }
  node.content = content;
}

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = findSeoPage(pathname);
    document.title = page?.title || "Page not found | Harsh Mahatha";
    setMeta("name", "description", page?.description || "The requested project could not be found.");
    setMeta("name", "robots", page ? "index, follow" : "noindex, follow");
    const canonical = document.head.querySelector('link[rel="canonical"]');
    canonical.href = origin + (page?.path || "/projects");
    setMeta("property", "og:title", document.title);
    setMeta("property", "og:description", page?.description || "Explore Harsh Mahatha's projects.");
    setMeta("property", "og:url", origin + (page?.path || "/projects"));
    setMeta("property", "og:image", origin + (page?.image || "/Images/valley/valley.webp"));
    setMeta("name", "twitter:title", document.title);
    setMeta("name", "twitter:description", page?.description || "Explore Harsh Mahatha's projects.");
    setMeta("name", "twitter:image", origin + (page?.image || "/Images/valley/valley.webp"));
    document.head.querySelector('script[data-seo-schema]').textContent =
      page ? JSON.stringify(seoSchema(page, origin)) : "";
  }, [pathname]);
  return null;
}

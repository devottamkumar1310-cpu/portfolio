import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  jsonLd?: Record<string, any>;
}

const DOMAIN = "https://www.devottamkumar.in";

export default function SEOHead({
  title,
  description,
  canonicalPath = "",
  ogImage = `${DOMAIN}/assets/eve_landing.png`,
  ogType = "website",
  jsonLd
}: SEOHeadProps) {
  useEffect(() => {
    // 1. Document Title
    document.title = title;

    // Helper function to update or create meta tags
    const updateMetaTag = (selector: string, attrName: string, attrValue: string, content: string) => {
      let element = document.querySelector(selector) as HTMLMetaElement | null;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // 2. Meta Description & Keywords
    updateMetaTag('meta[name="description"]', "name", "description", description);

    // 3. Canonical Link
    const fullCanonicalUrl = `${DOMAIN}${canonicalPath.startsWith("/") ? canonicalPath : "/" + canonicalPath}`;
    let canonicalElement = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalElement) {
      canonicalElement = document.createElement("link");
      canonicalElement.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.setAttribute("href", fullCanonicalUrl);

    // 4. Open Graph Tags
    updateMetaTag('meta[property="og:type"]', "property", "og:type", ogType);
    updateMetaTag('meta[property="og:title"]', "property", "og:title", title);
    updateMetaTag('meta[property="og:description"]', "property", "og:description", description);
    updateMetaTag('meta[property="og:url"]', "property", "og:url", fullCanonicalUrl);
    updateMetaTag('meta[property="og:image"]', "property", "og:image", ogImage);

    // 5. Twitter Card Tags
    updateMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    updateMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
    updateMetaTag('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

    // 6. Dynamic JSON-LD Script tag if provided
    const scriptId = "dynamic-page-jsonld";
    let scriptElement = document.getElementById(scriptId) as HTMLScriptElement | null;

    if (jsonLd) {
      if (!scriptElement) {
        scriptElement = document.createElement("script");
        scriptElement.id = scriptId;
        scriptElement.type = "application/ld+json";
        document.head.appendChild(scriptElement);
      }
      scriptElement.textContent = JSON.stringify(jsonLd);
    } else if (scriptElement) {
      scriptElement.remove();
    }
  }, [title, description, canonicalPath, ogImage, ogType, jsonLd]);

  return null;
}

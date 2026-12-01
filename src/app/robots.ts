import type { MetadataRoute } from "next";

/** El panel y la API no se indexan; el resto, abierto a los buscadores */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/panel", "/api/"],
    },
    sitemap: "https://zestudiobcn.com/sitemap.xml",
    host: "https://zestudiobcn.com",
  };
}

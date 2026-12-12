import type { MetadataRoute } from "next";

/** Todo abierto a los buscadores: no hay nada privado que esconder */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://zestudiobcn.com/sitemap.xml",
    host: "https://zestudiobcn.com",
  };
}

import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/i18n";

export const dynamic = "force-static";

const paths = ["", "/projetos/olist", "/projetos/bcb"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${siteUrl}/pt${p}/`,
    alternates: {
      languages: { "pt-BR": `${siteUrl}/pt${p}/`, en: `${siteUrl}/en${p}/` },
    },
  }));
}

import type { MetadataRoute } from "next";
import { locales, siteUrl } from "@/lib/i18n";

export const dynamic = "force-static";

const paths = ["", "/projetos/olist", "/projetos/bcb"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${p}/`,
      alternates: {
        languages: {
          "pt-BR": `${siteUrl}/pt${p}/`,
          en: `${siteUrl}/en${p}/`,
          "x-default": `${siteUrl}/pt${p}/`,
        },
      },
    })),
  );
}

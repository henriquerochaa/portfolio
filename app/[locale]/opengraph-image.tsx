import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import { type Locale, locales } from "@/lib/i18n";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Henrique Daniel da Rocha | Data Engineering";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = getDictionary(locale);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0D10",
          color: "#E8EAED",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>
          HD<span style={{ color: "#9BA4AF", fontWeight: 400 }}>Engineering</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#83A9C7", letterSpacing: 2 }}>{t.hero.eyebrow}</div>
          <div style={{ fontSize: 72, fontWeight: 600, lineHeight: 1.05, marginTop: 24, letterSpacing: -2 }}>
            {t.hero.title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#9BA4AF" }}>
          <span>{t.hero.name}</span>
          <span>Python · SQL · dbt · Airflow</span>
        </div>
      </div>
    ),
    size,
  );
}

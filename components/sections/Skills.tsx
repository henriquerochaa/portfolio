import { Reveal, StaggerGroup, StaggerItem } from "@/components/Reveal";
import type { Dictionary, SkillStatus } from "@/content/types";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

function Marker({ status }: { status: SkillStatus }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-2 shrink-0 rounded-full",
        status === "applied" ? "bg-brand" : "border border-text-muted",
      )}
    />
  );
}

export function Skills({
  t,
  learning,
}: {
  t: Dictionary["skills"];
  learning: Dictionary["education"]["learning"];
}) {
  return (
    <section id="competencias" aria-labelledby="h-comp" className="border-t border-line py-20 md:py-24">
      <div className="container-page">
        <Reveal>
          <SectionHeading id="h-comp" eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="tag gap-2">
              <Marker status="applied" />
              {t.legendApplied}
            </span>
            <span className="tag tag-studied gap-2">
              <Marker status="studied" />
              {t.legendStudied}
            </span>
          </div>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {t.groups.map((g, i) => (
            <StaggerItem key={g.domain} index={i} className="flex flex-col bg-ink-950 p-6 md:p-7">
              <h3 className="text-base font-semibold text-text">{g.domain}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s.name} className={cn("tag gap-2", s.status === "studied" && "tag-studied")}>
                    <Marker status={s.status} />
                    {s.name}
                    <span className="sr-only">
                      ({s.status === "applied" ? t.statusApplied : t.statusStudied})
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-[1.6] text-text-muted">{g.context}</p>
            </StaggerItem>
          ))}
          {/* completa a última linha da grade com o que está sendo estudado agora */}
          <StaggerItem
            index={t.groups.length}
            className="flex flex-col justify-end bg-ink-900 p-6 sm:col-span-1 md:p-7 lg:col-span-2"
          >
            <p className="font-mono text-xs text-brand">{learning.label}</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-text-soft">{learning.text}</p>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}

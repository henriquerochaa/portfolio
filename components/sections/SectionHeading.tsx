export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="max-w-[680px]">
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-4 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px] md:leading-[1.08]"
      >
        {title}
      </h2>
      {lead ? (
        <p className="mt-5 text-base leading-[1.65] text-text-muted md:text-lg">{lead}</p>
      ) : null}
    </div>
  );
}

import FadeIn from "@/components/ui/FadeIn";

/**
 * Consistent section title + optional lead paragraph.
 * Use as="h1" when the section is the main content of its own page.
 */
export default function SectionHeading({
  id,
  title,
  lead,
  as: Tag = "h2",
}: {
  id: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2";
}) {
  return (
    <FadeIn className="max-w-2xl">
      <span
        aria-hidden
        className="mb-5 block h-1 w-10 rounded-full bg-ochre"
      />
      <Tag
        id={`${id}-title`}
        className={
          Tag === "h1"
            ? "text-4xl font-semibold tracking-[-0.04em] text-fg sm:text-5xl"
            : "text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl"
        }
      >
        {title}
      </Tag>
      {lead && (
        <p className={`mt-4 leading-relaxed text-muted ${Tag === "h1" ? "text-lg" : "text-base"}`}>
          {lead}
        </p>
      )}
    </FadeIn>
  );
}

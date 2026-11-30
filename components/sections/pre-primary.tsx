import { ImageFrame } from "@/components/ui/image-frame";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { prePrimary as p } from "@/content/pre-primary";

type Item = { label: string; image: string };

function hasPhotos(items: Item[]) {
  return items.some((i) => i.image);
}

function Photos({
  items,
  showLabels = false,
}: {
  items: Item[];
  showLabels?: boolean;
}) {
  const shown = items.filter((i) => i.image);
  return (
    <div className="mt-10 grid grid-cols-2 gap-4 min-[900px]:grid-cols-3">
      {shown.map((i) => (
        <figure
          key={i.label}
          className="rounded-card bg-surface-2 shadow-card overflow-hidden"
        >
          <ImageFrame
            src={i.image}
            alt={i.label}
            ratio="4/3"
            className="rounded-none"
          />
          {showLabels && (
            <figcaption className="p-4 text-lg font-semibold">
              {i.label}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

export function PrePrimary() {
  return (
    <>
      {/* Daily routine */}
      <Section id="pre-primary">
        <SectionHeading eyebrow={p.routine.eyebrow} title={p.routine.title} />
        <p className="text-muted-foreground mt-6 max-w-[820px] text-lg">
          {p.routine.text}
        </p>
        {hasPhotos(p.routine.items) && (
          <Photos items={p.routine.items} showLabels />
        )}
      </Section>

      {/* Five studios */}
      {hasPhotos(p.studios.items) && (
        <Section tone="white">
          <SectionHeading eyebrow={p.studios.eyebrow} title={p.studios.title} />
          <Photos items={p.studios.items} showLabels />
        </Section>
      )}

      {/* Learning and exploration: photos only */}
      {hasPhotos(p.learning.items) && (
        <Section>
          <SectionHeading
            eyebrow={p.learning.eyebrow}
            title={p.learning.title}
          />
          <Photos items={p.learning.items} />
        </Section>
      )}

      {/* Physical development and dance */}
      <Section tone="white">
        <SectionHeading eyebrow={p.physical.eyebrow} title={p.physical.title} />
        <p className="text-muted-foreground mt-6 max-w-[820px] text-lg">
          {p.physical.text}
        </p>
        {hasPhotos(p.physical.items) && <Photos items={p.physical.items} />}
        {hasPhotos(p.dance.items) && (
          <>
            <h3 className="mt-12 text-2xl">{p.dance.title}</h3>
            <Photos items={p.dance.items} />
          </>
        )}
      </Section>

      {/* Events: photos only */}
      {hasPhotos(p.events.items) && (
        <Section>
          <SectionHeading eyebrow={p.events.eyebrow} title={p.events.title} />
          <Photos items={p.events.items} />
        </Section>
      )}

      {/* Home-school partnership */}
      <Section tone="white">
        <SectionHeading
          eyebrow={p.homeSchool.eyebrow}
          title={p.homeSchool.title}
        />
        <p className="text-muted-foreground mt-4 max-w-[820px] text-lg">
          {p.homeSchool.lead}
        </p>
        <div className="mt-8 grid gap-6 min-[900px]:grid-cols-2">
          {p.homeSchool.items.map((h) => (
            <div
              key={h.title}
              className="rounded-card border-line bg-surface-2 border p-6"
            >
              <h3 className="text-xl">{h.title}</h3>
              <p className="text-muted-foreground mt-3">{h.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

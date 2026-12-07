import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageFrame } from "@/components/ui/image-frame";
import { campusPhotos } from "@/content/campus-photos";

export function CampusPhotos() {
  const groups = campusPhotos
    .map((g) => ({ ...g, items: g.items.filter((i) => i.image) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      {groups.map((g, idx) => (
        <Section
          key={g.id}
          id={g.id}
          tone={idx % 2 === 0 ? "surface" : "white"}
        >
          <SectionHeading eyebrow={g.eyebrow} title={g.title} />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((i) => (
              <figure key={i.image}>
                <ImageFrame src={i.image} alt={i.label} ratio="4/3" />
                <figcaption className="text-muted-foreground mt-2 text-sm">
                  {i.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}

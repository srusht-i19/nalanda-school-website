import { ImageFrame } from "@/components/ui/image-frame";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";

export function WhyUs() {
  const { whyUs } = home;

  return (
    <Section>
      <SectionHeading eyebrow={whyUs.eyebrow} title={whyUs.title} />
      <div className="mt-10 grid gap-6 min-[640px]:grid-cols-2 min-[900px]:grid-cols-4">
        {whyUs.cards.map((c) => (
          <div
            key={c.title}
            className="nalanda-card rounded-card bg-surface-2 shadow-card flex flex-col overflow-hidden"
          >
            <ImageFrame
              src={c.image}
              alt={c.alt}
              ratio="4/3"
              className="rounded-none"
            />
            <div className="flex flex-col gap-2 p-6">
              <h3 className="text-2xl">{c.title}</h3>
              <p className="text-muted-foreground text-base">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

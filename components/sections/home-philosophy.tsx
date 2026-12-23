import { KoshaPie } from "@/components/sections/kosha-pie";
import { ImageFrame } from "@/components/ui/image-frame";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutExtra as x } from "@/content/about-extra";

export function HomePhilosophy() {
  return (
    <>
      {/* Philosophy */}
      <Section>
        <SectionHeading
          eyebrow={x.philosophy.eyebrow}
          title={x.philosophy.title}
        />
        <div className="mt-10 grid items-center gap-10 min-[900px]:grid-cols-[420px_1fr]">
          <ImageFrame
            src={x.philosophy.image}
            alt={x.philosophy.imageAlt}
            ratio="1/1"
            fit="contain"
            className="bg-[#fdf3dc]! p-4"
          />
          <div>
            <div className="text-muted-foreground space-y-2 text-lg">
              {x.philosophy.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-3">
              {x.philosophy.pillars.map((p) => (
                <li key={p.title} className="text-lg">
                  <strong className="text-primary">{p.title}</strong> -{" "}
                  {p.tagline}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Panchakosha */}
      <Section tone="white">
        <SectionHeading
          eyebrow={x.panchakosha.eyebrow}
          title={x.panchakosha.title}
        />
        <KoshaPie />
      </Section>
    </>
  );
}

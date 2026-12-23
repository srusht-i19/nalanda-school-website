import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ImageFrame } from "@/components/ui/image-frame";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/content/about";
import { faculty } from "@/content/faculty";
import { school } from "@/content/school";
import { AboutExtra } from "@/components/sections/about-extra";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About us",
  description: `About ${school.fullName}, a CBSE school in Kolhapur: our story, vision, mission, Brain-Body-Soul philosophy and principal's message.`,
};

export default function AboutPage() {
  const principal = faculty.find((p) => p.id === "principal");
  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        lead={about.hero.lead}
      />
      {/* Our story */}
      <Section className="pt-8 min-[900px]:pt-12">
        <div className="grid items-center gap-10 min-[900px]:grid-cols-2 min-[900px]:gap-14">
          <div>
            <SectionHeading
              eyebrow={about.story.eyebrow}
              title={about.story.title}
            />
            <div className="text-muted-foreground mt-6 space-y-4 text-lg">
              {about.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ImageFrame
            src="/images/gallery/school-building.webp"
            alt={about.story.imageAlt}
            ratio="4/3"
            priority
          />
        </div>
      </Section>
      <AboutExtra />
      {/* Principal's message */}
      <Section>
        <div className="grid items-start gap-10 min-[900px]:grid-cols-[500px_1fr] min-[900px]:gap-12">
          <div>
            <ImageFrame
              alt={`Portrait of ${principal?.name ?? "the principal"}`}
              src={"/images/gallery/principle.webp"}
              ratio="3/4"
            />
            <div className="mt-4 text-center">
              <p className="font-heading text-primary text-xl font-bold">
                {principal?.name}
              </p>
              <p className="text-muted-foreground text-sm">{principal?.role}</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow={about.principal.eyebrow}
              title={about.principal.title}
            />
            <div className="text-muted-foreground mt-6 space-y-4 text-lg">
              {about.principal.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

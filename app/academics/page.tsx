import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { ImageFrame } from "@/components/ui/image-frame";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { academics } from "@/content/academics";
import { school } from "@/content/school";
import { PrePrimary } from "@/components/sections/pre-primary";
import { prePrimary } from "@/content/pre-primary";

export const metadata: Metadata = {
  title: "Academics",
  alternates: { canonical: "/academics" },
  description: `CBSE curriculum, learning stages and assessment at ${school.fullName}, Kolhapur: Pre-Primary, Primary, Middle and Secondary.`,
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow={academics.hero.eyebrow}
        title={academics.hero.title}
        lead={academics.hero.lead}
      />

      {/* Stage tabs */}
      <Section tone="white">
        <SectionHeading
          eyebrow={academics.stagesHeading.eyebrow}
          title={academics.stagesHeading.title}
        />
        <Tabs defaultValue={academics.stages[0].id} className="mt-10">
          <TabsList className="flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
            {academics.stages.map((s) => (
              <TabsTrigger
                key={s.id}
                value={s.id}
                className="border-line data-[state=active]:bg-accent data-[state=active]:text-ink min-h-11 rounded-full border px-5"
              >
                {s.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {academics.stages.map((s) => (
            <TabsContent key={s.id} value={s.id} className="mt-6">
              <div className="rounded-card bg-surface p-8">
                <h3>{s.label}</h3>
                <p className="text-muted-foreground mt-1 text-sm font-semibold">
                  {s.age}
                </p>
                <h4 className="text-ink mt-6 font-semibold">Subjects</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {s.subjects.map((sub) => (
                    <li
                      key={sub}
                      className="border-line bg-surface-2 rounded-full border px-3 py-1 text-sm"
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
                <h4 className="text-ink mt-6 font-semibold">Our approach</h4>
                <p className="text-muted-foreground mt-2 max-w-[680px]">
                  {s.approach}
                </p>
                {s.id.includes("pre") && (
                  <>
                    <h4 className="text-ink mt-6 font-semibold">
                      Our five studios
                    </h4>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {prePrimary.studios.items.map((st) => (
                        <li
                          key={st.label}
                          className="border-line bg-surface-2 rounded-full border px-3 py-1 text-sm"
                        >
                          {st.label}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Section>
      {/* Secondary section */}
      <Section tone="surface">
        <SectionHeading
          eyebrow={academics.secondary.eyebrow}
          title={academics.secondary.title}
        />
        <p className="text-muted-foreground mt-3 max-w-[680px] text-sm">
          {academics.secondary.lead}
        </p>
        <div className="mt-10 grid gap-6 min-[640px]:grid-cols-2 min-[900px]:grid-cols-3">
          {academics.secondary.cards.map((c) => (
            <div key={c.title} className="rounded-card bg-surface-2 p-6">
              <h3 className="text-xl">{c.title}</h3>
              <p className="text-muted-foreground mt-3 text-[15px]">{c.text}</p>
            </div>
          ))}
        </div>
        <p className="text-primary mt-8 font-semibold">
          {academics.secondary.tagline}
        </p>
      </Section>
      {/* Beyond academics */}
      <Section tone="white">
        <SectionHeading
          eyebrow={academics.beyondHeading.eyebrow}
          title={academics.beyondHeading.title}
        />
        <div className="mt-10 grid gap-6 min-[640px]:grid-cols-2 min-[900px]:grid-cols-4">
          {academics.beyond.map((b) => (
            <div key={b.title} className="rounded-card bg-surface p-6">
              {b.image && (
                <div className="mb-4">
                  <ImageFrame src={b.image} alt={b.title} ratio="4/3" />
                </div>
              )}
              <h3 className="text-base">{b.title}</h3>
              <p className="text-muted-foreground text-sm] mt-2">{b.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <PrePrimary />
      <CtaBand />
    </>
  );
}

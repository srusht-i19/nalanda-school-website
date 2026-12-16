import { KoshaPie } from "@/components/sections/kosha-pie";
import { ImageFrame } from "@/components/ui/image-frame";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutExtra as x } from "@/content/about-extra";

const card = "rounded-card border-line bg-surface-2 border p-6";

export function AboutExtra() {
  return (
    <>
      {/* Vision and mission */}
      <Section tone="white">
        <SectionHeading
          eyebrow={x.visionMission.eyebrow}
          title={x.visionMission.title}
        />
        <div className="mt-10 grid gap-6 min-[900px]:grid-cols-2">
          <div className={card}>
            <h3 className="text-2xl">{x.visionMission.visionTitle}</h3>
            <div className="text-muted-foreground mt-4 space-y-3">
              {x.visionMission.vision.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className={card}>
            <h3 className="text-2xl">{x.visionMission.missionTitle}</h3>
            <div className="text-muted-foreground mt-4 space-y-3">
              {x.visionMission.mission.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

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

      {/* Recognition */}
      <Section>
        <div className="grid items-center gap-8 min-[900px]:grid-cols-[1fr_230px]">
          <div>
            <SectionHeading
              eyebrow={x.recognition.eyebrow}
              title={x.recognition.title}
            />
            <p className="text-muted-foreground mt-4 text-base">
              {x.recognition.intro}
              <strong className="text-ink">{x.recognition.award}</strong>
              {x.recognition.outro}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {x.recognition.highlights.map((h) => (
                <li
                  key={h}
                  className="text-primary rounded-full border border-orange-300 bg-orange-50 px-3 py-1 text-xs font-semibold"
                >
                  {h}
                </li>
              ))}
            </ul>
            {x.recognition.achievements.length > 0 && (
              <ul className="mt-5 grid gap-3 min-[640px]:grid-cols-2">
                {x.recognition.achievements.map((a) => (
                  <li key={a} className={card}>
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <ImageFrame
            src={x.recognition.image}
            alt={x.recognition.imageAlt}
            ratio="3/4"
          />
        </div>
      </Section>
    </>
  );
}

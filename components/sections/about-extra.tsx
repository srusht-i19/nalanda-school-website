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
            <p className="text-muted-foreground mt-4">
              {x.visionMission.mission}
            </p>
            <p className="mt-4 font-semibold">{x.visionMission.missionLead}</p>
            <ul className="text-muted-foreground mt-3 space-y-2">
              {x.visionMission.missionPoints.map((m) => (
                <li key={m} className="flex gap-3">
                  <span aria-hidden="true" className="text-accent-text mt-1">
                    ✓
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-muted-foreground mt-8 max-w-[820px] text-lg">
          {x.visionMission.closing}
        </p>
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
                  <strong className="text-primary">{p.title}</strong> —{" "}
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
        <SectionHeading
          eyebrow={x.recognition.eyebrow}
          title={x.recognition.title}
        />
        <p className="text-muted-foreground mt-6 max-w-[820px] text-lg">
          {x.recognition.intro}
          <strong className="text-ink">{x.recognition.award}</strong>
          {x.recognition.outro}
        </p>
        {x.recognition.achievements.length > 0 && (
          <ul className="mt-6 grid gap-3 min-[640px]:grid-cols-2">
            {x.recognition.achievements.map((a) => (
              <li key={a} className={card}>
                {a}
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}

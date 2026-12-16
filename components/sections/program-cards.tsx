import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ImageFrame } from "@/components/ui/image-frame";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/home";
import { programs } from "@/content/programs";

export function ProgramCards() {
  return (
    <Section tone="white">
      <div className="section-frame">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={home.programs.eyebrow}
            title={home.programs.title}
          />
          <Link href="/academics" className="font-semibold">
            {home.programs.linkLabel}
          </Link>
        </div>
        <div className="mt-10 grid gap-6 min-[900px]:grid-cols-3">
          {programs.map((p) => (
            <Link
              key={p.id}
              href="/academics"
              className="nalanda-card rounded-card bg-surface-2 text-ink shadow-card hover:text-ink flex flex-col overflow-hidden"
            >
              <ImageFrame
                src={p.image}
                alt={`${p.label} photo`}
                ratio="4/3"
                className="rounded-none"
              />
              <div className="flex flex-col gap-3 p-7">
                <Badge className="w-fit">{p.ages}</Badge>
                <h3 className="text-2xl">{p.label}</h3>
                <p className="text-muted-foreground text-base">{p.intro}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mx-auto mt-10 grid max-w-[1000px] gap-6 min-[640px]:grid-cols-2">
          <ImageFrame
            src="/images/gallery/school-building.webp"
            alt="The Nalanda Campus school building"
            ratio="4/3"
          />
          <ImageFrame
            src="/images/gallery/building-front.webp"
            alt="The Nalanda Campus building with the Brain, Body and Soul banners and the school courtyard"
            ratio="4/3"
          />
        </div>
      </div>
    </Section>
  );
}

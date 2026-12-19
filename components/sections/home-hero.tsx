import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ImageFrame } from "@/components/ui/image-frame";
import { home } from "@/content/home";

export function HomeHero() {
  const { hero } = home;
  return (
    <section className="relative mb-12 overflow-hidden bg-gradient-to-br from-[#0b3d26] via-[#0f5233] to-[#157347] py-8 text-white min-[900px]:mb-12 min-[900px]:py-8">
      {/* decorative glows */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-orange-400/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/10 blur-2xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-10 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:gap-6">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full bg-white/15 px-4 py-1.5 text-[13px] font-semibold tracking-[0.1em] text-orange-200 uppercase">
              {hero.eyebrow}
            </p>
            <h1 className="text-white">{hero.title}</h1>
            <p className="max-w-[520px] text-lg text-white/90">{hero.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="rounded-full bg-orange-500 px-6 py-3 font-semibold text-[#062915] shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-400"
              >
                Start admission
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/70 px-6 py-3 font-semibold text-white transition hover:bg-white/15"
              >
                Book a campus visit
              </Link>
            </div>
          </div>

          {/* Brain, Body and Soul diagram, transparent background */}
          <div className="mx-auto w-full max-w-[360px] min-[900px]:max-w-[560px]">
            <div data-hero-mascot className="relative aspect-square">
              <ImageFrame
                src={hero.image}
                alt={hero.imageAlt}
                ratio="1/1"
                fit="contain"
                priority
                className="bg-transparent!"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

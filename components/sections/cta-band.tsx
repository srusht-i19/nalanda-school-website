import { LinkButton } from "@/components/ui/link-button";
import { Section } from "@/components/ui/section";

export function CtaBand({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Section tone="primary">
      <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between">
        <div className="max-w-[620px]">
          <h2 className="text-white">
            {title ?? "Your Child's Bright Future Begins Here!"}
          </h2>
          <p className="text-on-primary-muted mt-3 text-lg">
            {description ??
              "Take the first step towards quality education and holistic development."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/admissions">Explore Admissions</LinkButton>
        </div>
      </div>
    </Section>
  );
}

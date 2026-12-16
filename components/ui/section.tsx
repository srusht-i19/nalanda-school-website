import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type SectionProps = React.ComponentProps<"section"> & {
  tone?: "surface" | "white" | "primary";
};

const tones = {
  surface: "bg-[#fff1e0]",
  white: "bg-[#e7f3ec]",
  primary: "bg-primary text-white",
};

export function Section({
  tone = "surface",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("py-10 min-[900px]:py-14", tones[tone], className)}
      {...props}
    >
      <Container>
        {tone === "primary" ? (
          children
        ) : (
          <div className="section-frame">{children}</div>
        )}
      </Container>
    </section>
  );
}

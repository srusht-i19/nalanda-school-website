import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { school } from "@/content/school";

const tel = (n: string) => `tel:${n.replace(/[^+\d]/g, "")}`;

const card =
  "flex items-center gap-4 rounded-2xl border-2 border-primary/20 border-t-[5px] border-t-orange-500 bg-white p-5 shadow-[0_10px_24px_rgb(11_61_38/0.12)] transition hover:-translate-y-1 hover:shadow-[0_16px_32px_rgb(11_61_38/0.2)]";
const icon =
  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white";

export function HomeContact() {
  return (
    <section className="bg-surface py-10 min-[900px]:py-14">
      <Container>
        <div className="grid gap-5 min-[900px]:grid-cols-[1.4fr_1fr_1fr]">
          <div className={card}>
            <span className={icon}>
              <MapPin aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
                Visit us
              </p>
              <p className="text-ink mt-1 text-lg leading-snug font-semibold">
                {school.address.line1}
              </p>
            </div>
          </div>
          {[school.phone, school.phone2].map((n, i) => (
            <a
              key={n}
              href={tel(n)}
              className={`${card} text-ink hover:text-ink`}
            >
              <span className={icon}>
                <Phone aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <p className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
                  {i === 0 ? "Call us" : "Admissions"}
                </p>
                <p className="mt-1 text-xl font-bold">{n}</p>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

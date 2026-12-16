import Link from "next/link";
import { Container } from "@/components/ui/container";
import { home } from "@/content/home";
import { emailHref, phoneHref, school } from "@/content/school";

const link = "text-on-primary-muted transition-colors hover:text-orange-300";
const heading =
  "font-body text-xs font-bold uppercase tracking-widest text-orange-400";

export function Footer() {
  const { address } = school;
  return (
    <footer className="border-accent text-on-primary-muted border-t-4 bg-gradient-to-br from-[#013c1c] via-[#0b4d2c] to-[#136b3d] text-sm">
      <Container className="grid gap-8 py-10 min-[900px]:grid-cols-[1.4fr_1fr_1.3fr_1fr]">
        <div>
          <p className="font-heading text-xl font-bold text-white">
            {school.name}
          </p>
          <span className="mt-2 block h-1 w-12 rounded-full bg-orange-500" />
          <p className="mt-3 leading-relaxed">
            {address.line1}, {address.city}, {address.state} {address.pin}
          </p>
          <p className="mt-2 text-xs text-orange-200">{home.hero.check}</p>
        </div>

        <div>
          <h2 className={heading}>Quick links</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
            {school.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="mt-3 space-y-1.5">
            <li>
              <a href={phoneHref} className={link}>
                {school.phone}
              </a>
              {" · "}
              <a
                href={`tel:${school.phone2.replace(/[^+\d]/g, "")}`}
                className={link}
              >
                {school.phone2}
              </a>
            </li>
            <li>
              <a href={emailHref} className={link}>
                {school.email}
              </a>
            </li>
            {school.hours.map((h) => (
              <li key={h.days}>
                {h.days}: {h.time}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Follow us</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {school.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="inline-flex rounded-full border border-orange-400/70 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-orange-500 hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="bg-black/25 py-3 text-center text-xs">
        © {new Date().getFullYear()} {school.name}. All rights reserved.
      </div>
    </footer>
  );
}

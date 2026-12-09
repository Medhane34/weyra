import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { contact } from "@/lib/content/home";

const explore = [
  { label: "About the group", href: "/about" },
  { label: "What we deliver", href: "/services" },
  { label: "Selected projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Contact", href: "/contact" },
];

const capabilities = [
  "Project study & research",
  "Import & export",
  "Engineering & construction",
  "Project financing",
  "Agro-industry",
];

export function Footer() {
  return (
    <footer data-surface="dark" className="bg-ink text-limestone">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Weyra Group — home">
              <Image
                src="/images/weyra-logo-lockup.png"
                alt="Weyra Engineering and General Trading Ltd"
                width={538}
                height={469}
                className="h-32 w-auto bg-white p-2"
              />
            </Link>
            <p className="mt-6 font-serif text-xl italic leading-snug text-limestone/90">
              “Making our common dreams real.”
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-limestone/60">
              A diversified East African group working across construction,
              project finance, agro-industry and commodity supply.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-gold">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-limestone/70 transition-colors duration-200 hover:text-limestone"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-gold">
              Capabilities
            </h2>
            <ul className="mt-5 space-y-3">
              {capabilities.map((item) => (
                <li key={item} className="text-sm text-limestone/70">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-gold">
              Office
            </h2>
            <address className="mt-5 space-y-1 text-sm not-italic leading-relaxed text-limestone/70">
              {contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <ul className="mt-4 space-y-2">
              {contact.phones.map((phone, index) => (
                <li key={phone}>
                  <a
                    href={`tel:${contact.phoneHrefs[index]}`}
                    className="font-mono text-[0.75rem] tracking-[0.04em] text-limestone/70 transition-colors duration-200 hover:text-limestone"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              {contact.emails.map((email) => (
                <li key={email}>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-limestone/70 transition-colors duration-200 hover:text-limestone"
                  >
                    {email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-limestone/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-limestone/50">
            © 2026 {contact.company}
          </p>
          <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-limestone/50">
            Web design by{" "}
            <a
              href="https://aligoo-digital.agency"
              target="_blank"
              rel="noopener noreferrer"
              className="text-limestone/70 underline decoration-limestone/20 underline-offset-4 transition-colors duration-200 hover:text-gold"
            >
              Aligoo
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MobileMenu } from "@/components/layout/MobileMenu";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Partnerships", href: "/partnerships" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-cement bg-limestone">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label="Weyra Group — home">
          <Image
            src="/images/weyra-logo-mark.png"
            alt="Weyra Group logo"
            width={402}
            height={323}
            sizes="48px"
            quality={95}
            priority
            className="h-9 w-auto sm:h-11"
          />
          <span className="flex flex-col gap-1">
            <span className="font-display text-[1.0625rem] font-semibold leading-none tracking-[0.2em] text-ink">
              WEYRA
            </span>
            <span className="font-mono text-[0.5rem] uppercase leading-none tracking-[0.32em] text-slate">
              Group · East Africa
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-slate transition-colors duration-200 hover:text-ink"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 h-px w-0 bg-navy transition-all duration-300 group-hover:w-full"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-slate lg:flex">
            <span className="inline-block h-1.5 w-1.5 bg-navy" aria-hidden="true" />
            Grade I contractor
          </span>
          <ThemeToggle />
          <ButtonLink
            href="/contact"
            className="hidden px-5 md:inline-flex lg:px-6"
          >
            Discuss a project
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}

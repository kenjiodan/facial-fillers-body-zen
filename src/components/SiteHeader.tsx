import { Link } from "@tanstack/react-router";
import { Mail, Menu, Phone } from "lucide-react";
import { useState } from "react";
import logoMark from "@/assets/logo-mark.png.asset.json";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

const navLink =
  "text-sm font-medium text-foreground transition-colors hover:text-plum data-[status=active]:text-plum";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Corpo Esbelta – início">
      <img src={logoMark.url} alt="" width={52} height={58} className="h-14 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-script text-4xl leading-[0.8] text-primary">{site.name}</span>
        <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-rose">
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-1.5 text-xs sm:justify-start">
          <a href={`tel:+${site.phoneE164}`} className="inline-flex items-center gap-1.5">
            <Phone className="size-3.5 shrink-0" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 sm:inline-flex">
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </div>
      <div className="border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-2 md:grid-cols-[1fr_auto_1fr]">
          <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
            <Link to="/" className={navLink} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/especialidades" className={navLink}>
              Especialidades
            </Link>
            <Link to="/contato" className={navLink}>
              Contato
            </Link>
          </nav>
          <div className="md:justify-self-center">
            <Logo />
          </div>
          <div className="hidden justify-self-end md:block">
            <WhatsAppButton className="px-5 py-2.5" />
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-11 items-center justify-center rounded-full text-primary md:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="size-6" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-6 p-8">
              <SheetTitle className="font-display text-xl text-primary">Menu</SheetTitle>
              <nav className="flex flex-col gap-5" aria-label="Menu">
                <Link to="/" className={navLink} onClick={() => setOpen(false)}>
                  Home
                </Link>
                <Link to="/especialidades" className={navLink} onClick={() => setOpen(false)}>
                  Especialidades
                </Link>
                <Link to="/contato" className={navLink} onClick={() => setOpen(false)}>
                  Contato
                </Link>
              </nav>
              <WhatsAppButton />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

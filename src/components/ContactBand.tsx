import { Mail, MapPin, Phone } from "lucide-react";
import { CatalogTitle } from "@/components/CatalogTitle";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { mapsLink, site } from "@/lib/site";

export function ContactBand({ as: Tag = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className="bg-blush px-4 py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Tag className="flex flex-col items-center">
          <span className="text-2xl font-semibold uppercase tracking-[0.22em] text-plum sm:text-3xl">
            Entre em contato
          </span>
          <span className="mt-4 font-script text-7xl leading-[0.9] text-rose sm:text-8xl">
            Agende sua consulta
          </span>
        </Tag>
        <ul className="mt-8 w-full space-y-3 rounded-[2.5rem] bg-card px-6 py-8 text-base text-foreground shadow-soft sm:text-lg">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 break-all hover:text-plum"
            >
              <Mail className="size-4 shrink-0 text-rose" aria-hidden="true" />
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={`tel:+${site.phoneE164}`}
              className="inline-flex items-center gap-2 hover:text-plum"
            >
              <Phone className="size-4 shrink-0 text-rose" aria-hidden="true" />
              Tel: {site.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-plum"
            >
              <MapPin className="size-4 shrink-0 text-rose" aria-hidden="true" />
              {site.address}, {site.city}
            </a>
          </li>
        </ul>
        <WhatsAppButton className="mt-8" label="Agendar pelo WhatsApp" />
      </div>
    </section>
  );
}

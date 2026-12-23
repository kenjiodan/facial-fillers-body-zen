import { CatalogTitle } from "@/components/CatalogTitle";
import { whatsappLink } from "@/lib/site";
import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  const name = `${service.script} ${service.caps}`;
  return (
    <article className="flex h-full flex-col items-center rounded-3xl bg-card px-6 pb-7 pt-8 text-center shadow-soft">
      <div className="relative">
        <div className="leaf absolute -bottom-2 -right-2 size-28 bg-blush" aria-hidden="true" />
        {service.image ? (
          <img
            src={service.image}
            alt={name}
            loading="lazy"
            width={112}
            height={112}
            className="leaf relative size-28 object-cover"
          />
        ) : (
          <div className="leaf relative size-28 bg-accent" />
        )}
      </div>
      <CatalogTitle script={service.script} caps={service.caps} className="mt-6" />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
        {service.description}
      </p>
      <a
        href={whatsappLink(name)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Agendar avaliação: ${name}`}
        className="mt-5 text-sm font-semibold text-primary underline decoration-rose underline-offset-4 transition-colors hover:text-plum"
      >
        Agendar avaliação
      </a>
    </article>
  );
}

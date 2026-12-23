import { createFileRoute } from "@tanstack/react-router";
import { CatalogTitle } from "@/components/CatalogTitle";
import { ContactBand } from "@/components/ContactBand";
import { ServiceCard } from "@/components/ServiceCard";
import { categories, servicesByCategory } from "@/lib/services";

const title = "Especialidades | Clínica Corpo Esbelta";
const description =
  "Catálogo de serviços estéticos da Clínica Corpo Esbelta: tratamentos faciais, preenchimentos, estética corporal e ozonioterapia.";

export const Route = createFileRoute("/especialidades")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Especialidades,
});

function Especialidades() {
  return (
    <>
      <section className="bg-hero px-4 py-16 text-center">
        <CatalogTitle as="h1" size="lg" script="Catálogo" caps="Serviços Estéticos" />
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Cuidados personalizados para sua beleza. Cada protocolo é definido após avaliação
          profissional.
        </p>
        <nav aria-label="Categorias" className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-lg bg-card px-5 py-2.5 font-display text-sm font-semibold text-foreground shadow-soft transition-colors hover:bg-secondary"
            >
              {category.label}
            </a>
          ))}
        </nav>
      </section>

      {categories.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          className={`scroll-mt-28 px-4 py-16 ${index % 2 === 1 ? "bg-accent" : ""}`}
        >
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <h2 className="font-display text-3xl font-bold text-foreground">{category.label}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{category.intro}</p>
            </div>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {servicesByCategory(category.id).map((service) => (
                <li key={service.slug}>
                  <ServiceCard service={service} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <ContactBand />
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Droplets, Sparkles, Syringe, Waves } from "lucide-react";
import teamPhoto from "@/assets/equipe.jpg.asset.json";
import { ContactBand } from "@/components/ContactBand";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { categories, services, servicesByCategory, type CategoryId } from "@/lib/services";

const title = "Clínica Corpo Esbelta | Clínica de Estética em Manaus";
const description =
  "Tratamentos faciais, preenchimentos, estética corporal e ozonioterapia com protocolos personalizados. Agende sua consulta na Clínica Corpo Esbelta.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

const highlights: { id: CategoryId; icon: typeof Sparkles; title: string; text: string }[] = [
  {
    id: "facial",
    icon: Sparkles,
    title: "Tratamentos Faciais",
    text: "Limpeza de pele, peelings, botox, skinbooster e mais cuidados para o rosto.",
  },
  {
    id: "preenchimentos",
    icon: Syringe,
    title: "Preenchimentos",
    text: "Ácido hialurônico para lábios, mento e contorno, com resultado natural.",
  },
  {
    id: "corporal",
    icon: Waves,
    title: "Estética Corporal",
    text: "Protocolos para gordura localizada, flacidez, celulite e contorno corporal.",
  },
  {
    id: "ozonioterapia",
    icon: Droplets,
    title: "Ozonioterapia",
    text: "Terapias complementares com ozônio, indicadas após avaliação profissional.",
  },
];

const gallerySlugs = [
  "botox-facial",
  "preenchimento-labial",
  "limpeza-de-pele",
  "preenchimento-bigodes",
  "skinbooster",
  "lipo-enzimatica",
  "ozonio-linhas-de-expressao",
  "drenagem-linfatica",
];
const gallery = gallerySlugs.flatMap((slug) => {
  const service = services.find((item) => item.slug === slug);
  return service?.image ? [{ ...service, image: service.image }] : [];
});

function Index() {
  return (
    <>
      <section className="bg-hero relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-36 pt-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:pt-16">
          <div className="text-center md:text-left">
            <p className="font-script text-6xl leading-[0.8] text-rose">Corpo Esbelta</p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-tight text-foreground sm:text-5xl">
              Cuidado e tecnologia a serviço da <strong className="font-bold">sua beleza.</strong>
            </h1>
            <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:mx-0">
              Tratamentos estéticos faciais e corporais com protocolos personalizados, definidos
              após avaliação profissional, para resultados naturais e harmoniosos.
            </p>
            <WhatsAppButton className="mt-8" />
          </div>
          <div className="relative mx-auto w-full max-w-sm md:max-w-md">
            <div
              className="leaf absolute -bottom-5 -right-5 size-full bg-background/80"
              aria-hidden="true"
            />
            <img
              src={teamPhoto.url}
              alt="Profissionais da Clínica Corpo Esbelta"
              width={1000}
              height={1000}
              fetchPriority="high"
              className="leaf relative aspect-square w-full bg-background object-cover"
            />
          </div>
        </div>
        <svg
          className="absolute inset-x-0 bottom-0 h-16 w-full text-background"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 80V40C360 0 1080 0 1440 40v40z" fill="currentColor" />
        </svg>
      </section>

      <section className="relative z-10 -mt-28 px-4">
        <h2 className="sr-only">Nossas áreas de cuidado</h2>
        <ul className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ id, icon: Icon, title: cardTitle, text }) => (
            <li key={id}>
              <Link
                to="/especialidades"
                hash={id}
                className="flex h-full flex-col items-center rounded-3xl bg-card px-6 py-7 text-center shadow-soft transition-transform hover:-translate-y-1"
              >
                <Icon className="size-8 text-rose" strokeWidth={1.25} aria-hidden="true" />
                <span className="mt-4 font-display text-base font-semibold text-foreground">
                  {cardTitle}
                </span>
                <span className="mt-2 text-xs leading-relaxed text-muted-foreground">{text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Beleza com naturalidade.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Conheça alguns dos procedimentos realizados na Clínica Corpo Esbelta.
          </p>
          <Carousel opts={{ align: "start", loop: true }} className="mx-auto mt-10 max-w-5xl px-12">
            <CarouselContent>
              {gallery.map((item) => (
                <CarouselItem key={item.slug} className="basis-1/2 md:basis-1/4">
                  <figure>
                    <img
                      src={item.image}
                      alt={`${item.script} ${item.caps}`}
                      loading="lazy"
                      width={300}
                      height={400}
                      className="aspect-[3/4] w-full rounded-2xl object-cover"
                    />
                    <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-plum">
                      {item.script} {item.caps}
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" aria-label="Fotos anteriores" />
            <CarouselNext className="right-0" aria-label="Próximas fotos" />
          </Carousel>
        </div>
      </section>

      <section className="relative bg-accent px-4 pb-20 pt-28">
        <svg
          className="absolute inset-x-0 top-0 h-16 w-full text-background"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0v20c360 60 1080 60 1440 0V0z" fill="currentColor" />
        </svg>
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Especialidades
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Cuidados personalizados para sua beleza
          </p>
          <Tabs defaultValue="facial" className="mt-8">
            <TabsList className="mx-auto flex h-auto flex-wrap justify-center gap-3 bg-transparent p-0">
              {categories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="rounded-lg bg-card px-5 py-2.5 font-display text-sm font-semibold text-foreground shadow-soft data-[state=active]:bg-secondary data-[state=active]:text-foreground"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="mt-10">
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {servicesByCategory(category.id)
                    .slice(0, 6)
                    .map((service) => (
                      <li key={service.slug}>
                        <ServiceCard service={service} />
                      </li>
                    ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
          <Link
            to="/especialidades"
            className="mt-10 inline-flex items-center justify-center rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Ver todas as especialidades
          </Link>
        </div>
      </section>

      <ContactBand />
    </>
  );
}

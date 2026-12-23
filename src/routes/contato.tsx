import { createFileRoute } from "@tanstack/react-router";
import teamPhoto from "@/assets/equipe.jpg.asset.json";
import { ContactBand } from "@/components/ContactBand";

const title = "Contato | Clínica Corpo Esbelta";
const description =
  "Agende sua consulta na Clínica Corpo Esbelta: (92) 98131-2715, Rua São Luiz, 313B - Flores.";

export const Route = createFileRoute("/contato")({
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
  component: Contato,
});

function Contato() {
  return (
    <>
      <section className="bg-blush px-4 pt-16">
        <img
          src={teamPhoto.url}
          alt="Profissionais da Clínica Corpo Esbelta"
          width={1000}
          height={1000}
          fetchPriority="high"
          className="leaf mx-auto aspect-square w-full max-w-sm bg-background object-cover"
        />
      </section>
      <ContactBand as="h1" />
    </>
  );
}

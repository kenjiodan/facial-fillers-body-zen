import { Link } from "@tanstack/react-router";
import logoFull from "@/assets/logo-full.png.asset.json";
import { mapsLink, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-background px-4 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 text-center md:grid-cols-3 md:text-left">
        <img
          src={logoFull.url}
          alt="Corpo Esbelta – Clínica de Estética"
          loading="lazy"
          width={220}
          height={226}
          className="mx-auto h-40 w-auto md:mx-0"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-plum">Navegação</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-plum">
                Home
              </Link>
            </li>
            <li>
              <Link to="/especialidades" className="hover:text-plum">
                Especialidades
              </Link>
            </li>
            <li>
              <Link to="/contato" className="hover:text-plum">
                Contato
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-plum">Contato</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:+${site.phoneE164}`} className="hover:text-plum">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all hover:text-plum">
                {site.email}
              </a>
            </li>
            <li>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-plum">
                {site.address}, {site.city}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {site.name} – {site.tagline}. Todos os direitos reservados.
      </p>
    </footer>
  );
}

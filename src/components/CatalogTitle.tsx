import { cn } from "@/lib/utils";

/** Two-part title from the catalog: a handwritten word over spaced capitals. */
export function CatalogTitle({
  script,
  caps,
  as: Tag = "h3",
  size = "md",
  className,
}: {
  script: string;
  caps: string;
  as?: "h1" | "h2" | "h3";
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <Tag className={cn("flex flex-col items-center text-center", className)}>
      <span
        className={cn(
          "font-script leading-[0.9] text-rose",
          size === "lg" ? "text-7xl sm:text-8xl" : "text-5xl",
        )}
      >
        {script}
      </span>
      <span
        className={cn(
          "font-semibold uppercase text-plum",
          size === "lg"
            ? "mt-3 text-2xl tracking-[0.22em] sm:text-3xl"
            : "mt-1.5 text-sm tracking-[0.2em]",
        )}
      >
        {caps}
      </span>
    </Tag>
  );
}

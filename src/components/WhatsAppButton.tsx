import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site";

export function WhatsAppButton({
  label = "Agendar Consulta",
  treatment,
  className,
}: {
  label?: string;
  treatment?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(treatment)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-plum focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
      {label}
    </a>
  );
}

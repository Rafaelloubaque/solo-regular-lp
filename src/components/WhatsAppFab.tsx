import { MessageCircle, ArrowDown } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { CONTACT } from "@/lib/site-data";

export function WhatsAppFab() {
  const isServicesPage = useLocation().pathname === "/servicos";
  return (
    <a
      href={isServicesPage ? "#formulario-contato" : CONTACT.whatsappUrl}
      target={isServicesPage ? undefined : "_blank"}
      rel={isServicesPage ? undefined : "noopener noreferrer"}
      aria-label={isServicesPage ? "Ir para o formulário" : "Falar no WhatsApp"}
      className="fixed bottom-5 right-5 z-50 hidden items-center gap-2 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 sm:inline-flex"
    >
      {isServicesPage ? <ArrowDown className="size-5" /> : <MessageCircle className="size-5" />}
      <span className="hidden text-sm font-medium sm:inline">
        {isServicesPage ? "Formulário" : "WhatsApp"}
      </span>
    </a>
  );
}

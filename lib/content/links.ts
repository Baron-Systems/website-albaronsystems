import type { ContactContent } from "./types";

/* Turn stored contact details into link targets. Safe on client and server. */

export function phoneHref(c: ContactContent): string {
  return `tel:${c.phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappHref(c: ContactContent): string {
  return `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`;
}

export function emailHref(c: ContactContent): string {
  return `mailto:${c.email.trim()}`;
}

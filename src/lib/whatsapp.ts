import { site } from "../content/site";

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`;
}

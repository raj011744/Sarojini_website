import { messages, site } from "../content/site";
import { whatsappUrl } from "../lib/whatsapp";

export function Footer() {
  return (
    <footer className="site-footer">
      <span>
        {site.studio} · {site.artist}
      </span>
      <span>
        <a href={whatsappUrl(messages.general)} target="_blank" rel="noreferrer">
          WhatsApp {site.whatsappDisplay}
        </a>
        {" · "}
        <a href={site.instagram} target="_blank" rel="noreferrer">
          {site.instagramHandle}
        </a>
      </span>
    </footer>
  );
}

import { motion } from "framer-motion";
import { Reveal, SplitWords, ease } from "../components/Motion";
import { copy, messages, site } from "../content/site";
import { whatsappUrl } from "../lib/whatsapp";

const choices = [
  { label: "Enquire about a painting", message: messages.painting, image: "/art/lotus-pond.jpg" },
  { label: "Request a commission", message: messages.commission, image: "/art/rajasthani-man.jpg" },
  { label: "Ask about a workshop", message: messages.workshop, image: "/life/workshop.jpg" },
];

export function Enquire() {
  return (
    <div className="page">
      <h1 className="display page-title">
        <SplitWords text={copy.enquire.title} accent={["Sarojini."]} delay={0.3} />
      </h1>
      <Reveal delay={0.7}>
        <p className="prose" style={{ marginTop: 36 }}>
          {copy.enquire.intro}
        </p>
      </Reveal>
      <div className="choices">
        {choices.map((c, i) => (
          <motion.a
            key={c.label}
            className="choice"
            href={whatsappUrl(c.message)}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, transition: { duration: 0.5, ease } }}
            transition={{ duration: 1, ease, delay: 0.8 + i * 0.12 }}
          >
            <img src={c.image} alt="" />
            <b>{c.label}</b>
            <span>WhatsApp →</span>
          </motion.a>
        ))}
      </div>
      <Reveal>
        <div className="contact-lines">
          <a href={whatsappUrl(messages.general)} target="_blank" rel="noreferrer">
            <small>WhatsApp</small>
            {site.whatsappDisplay}
          </a>
          <a href={site.instagram} target="_blank" rel="noreferrer">
            <small>Instagram</small>
            {site.instagramHandle}
          </a>
        </div>
      </Reveal>
    </div>
  );
}

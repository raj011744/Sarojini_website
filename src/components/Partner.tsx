import { motion } from "framer-motion";
import { site } from "../content/site";
import { ease } from "./Motion";

const { partner } = site;

/** The "INBIDZ | Partner Studio" lockup, as on the InBidz partner posts. */
export function PartnerBadge({ className = "partner-badge" }: { className?: string }) {
  return (
    <a className={className} href={partner.url} target="_blank" rel="noreferrer" aria-label={`${partner.name} ${partner.label}`}>
      <img src={partner.mark} alt="" />
      <span>
        <b>{partner.name}</b>
        {partner.label}
      </span>
    </a>
  );
}

/** Quiet band: the mark draws in, then the line. */
export function PartnerBand() {
  return (
    <section className="partner-band" aria-label={`${partner.name} ${partner.label}`}>
      <motion.img
        src={partner.mark}
        alt=""
        initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)", rotate: -8 }}
        whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)", rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease, delay: 0.4 }}
      >
        <p className="eyebrow">{partner.label}</p>
        <p className="partner-line">{partner.line}</p>
        <a className="text-link" href={partner.url} target="_blank" rel="noreferrer">
          Visit InBidz →
        </a>
      </motion.div>
    </section>
  );
}

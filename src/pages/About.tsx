import { motion } from "framer-motion";
import { Magnetic, ParallaxImage, Reveal, SplitWords, ease } from "../components/Motion";
import { PartnerBadge } from "../components/Partner";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { copy, messages, site } from "../content/site";

const sections = [
  ["Early start", copy.about.early],
  ["Exhibitions and travel", copy.about.travel],
  ["Studio", copy.about.studio],
] as const;

export function About() {
  return (
    <div className="page">
      <div className="about">
        <motion.figure
          className="portrait"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.6, ease, delay: 0.3 }}
        >
          <motion.img
            src="/life/portrait.jpg"
            alt="Sarojini Datta"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease, delay: 0.3 }}
          />
        </motion.figure>
        <div>
          <h1 className="display page-title">
            <SplitWords text={copy.about.title} accent={["Datta"]} delay={0.4} />
          </h1>
          <Reveal delay={0.7}>
            <p className="prose" style={{ marginTop: 36 }}>
              {copy.about.lead}
            </p>
          </Reveal>
          <Reveal delay={0.8}>
            <p className="prose" style={{ marginTop: "1.1em" }}>
              {copy.about.practice}
            </p>
          </Reveal>
          {sections.map(([title, text]) => (
            <Reveal key={title}>
              <h2>{title}</h2>
              <p className="prose">{text}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="prose" style={{ marginTop: "1.1em" }}>
              {site.partner.line}
            </p>
            <div style={{ marginTop: 20 }}>
              <PartnerBadge />
            </div>
          </Reveal>
          <Reveal>
            <h2>Awards and honours</h2>
          </Reveal>
          <ul className="awards">
            {copy.about.awards.map((award, i) => (
              <Reveal as="li" key={award} delay={i * 0.08} y={20}>
                <span>0{i + 1}</span>
                {award}
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <div className="btns">
              <Magnetic>
                <WhatsAppLink message={messages.general}>Enquire on WhatsApp</WhatsAppLink>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </div>
      <ParallaxImage
        className="wide-photo"
        src="/life/exhibition.jpg"
        alt="Sarojini Datta with her watercolour paintings at an exhibition"
      />
    </div>
  );
}

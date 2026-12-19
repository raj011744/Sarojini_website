import { Magnetic, ParallaxImage, Reveal, SplitWords } from "../components/Motion";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { copy, messages } from "../content/site";

export function Workshops() {
  return (
    <div className="page">
      <h1 className="display page-title">
        <SplitWords text={copy.workshops.title} accent={["studio."]} delay={0.3} />
      </h1>
      <Reveal delay={0.7}>
        <p className="prose" style={{ marginTop: 36 }}>
          {copy.workshops.body}
        </p>
        <p className="prose">{copy.workshops.detail}</p>
        <p className="prose">{copy.workshops.note}</p>
      </Reveal>
      <Reveal delay={0.9}>
        <div className="btns">
          <Magnetic>
            <WhatsAppLink className="btn wa" message={messages.workshop}>
              Ask about workshops
            </WhatsAppLink>
          </Magnetic>
          <Magnetic>
            <WhatsAppLink message={messages.demo}>Ask about demonstrations</WhatsAppLink>
          </Magnetic>
        </div>
      </Reveal>
      <div className="life-grid">
        <figure>
          <ParallaxImage className="img" src="/life/plein-air.jpg" alt="Sarojini Datta painting outdoors" amount={50} />
          <figcaption className="caption">Painting outdoors</figcaption>
        </figure>
        <figure>
          <ParallaxImage
            className="img"
            src="/life/workshop.jpg"
            alt="Sarojini Datta giving a watercolour demonstration at the studio"
            amount={50}
          />
          <figcaption className="caption">A studio demonstration</figcaption>
        </figure>
      </div>
    </div>
  );
}

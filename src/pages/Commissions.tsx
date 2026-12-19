import { Magnetic, ParallaxImage, Reveal, SplitWords } from "../components/Motion";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { copy, messages } from "../content/site";

export function Commissions() {
  return (
    <div className="page">
      <div className="split">
        <div>
          <h1 className="display page-title">
            <SplitWords text={copy.commissions.title} accent={["you."]} delay={0.3} />
          </h1>
          <Reveal delay={0.7}>
            <p className="prose" style={{ marginTop: 36 }}>
              {copy.commissions.body}
            </p>
          </Reveal>
          <ol className="steps">
            {copy.commissions.steps.map((step, i) => (
              <Reveal as="li" key={step} delay={i * 0.1}>
                <span>0{i + 1}</span>
                <p>{step}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal>
            <div className="btns">
              <Magnetic>
                <WhatsAppLink className="btn wa" message={messages.commission}>
                  Commission on WhatsApp
                </WhatsAppLink>
              </Magnetic>
            </div>
          </Reveal>
        </div>
        <ParallaxImage
          className="art"
          src="/art/temple-dancer.jpg"
          alt="Dancer in a temple doorway, watercolour by Sarojini Datta"
          amount={40}
        />
      </div>
    </div>
  );
}

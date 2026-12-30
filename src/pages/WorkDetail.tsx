import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Magnetic, SplitWords, ease } from "../components/Motion";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { messages, site } from "../content/site";
import { getWork, sizeLine, works } from "../content/works";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease, delay },
});

export function WorkDetail() {
  const { slug } = useParams();
  const work = slug ? getWork(slug) : undefined;

  if (!work) {
    return (
      <div className="page">
        <h1 className="display page-title">Work not found</h1>
        <p className="prose">This painting is not in the current selection.</p>
        <div className="btns">
          <Link className="btn" to="/works">
            Return to works
          </Link>
        </div>
      </div>
    );
  }

  const i = works.indexOf(work);
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];

  return (
    <>
      <section className="detail">
        <motion.div
          className="frame"
          initial={{ opacity: 0, scale: 0.92, rotate: -1.5, y: 40 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
          transition={{ duration: 1.4, ease, delay: 0.2 }}
        >
          <motion.img
            src={work.image}
            alt={work.alt}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.6, ease, delay: 0.5 }}
          />
        </motion.div>
        <div>
          <motion.p className="eyebrow" {...fade(0.5)}>
            {work.medium}
            {work.year ? ` · ${work.year}` : ""}
          </motion.p>
          <h1 className="display">
            <SplitWords text={work.title} delay={0.6} />
          </h1>
          <motion.p className="prose" {...fade(0.9)}>
            {work.title}. {work.medium}. An original painting by {site.artist}. {work.sold ? "This painting has been sold." : "Enquire for availability."}
          </motion.p>
          <motion.dl {...fade(1.05)}>
            <dt>Artist</dt>
            <dd>{site.artist}</dd>
            <dt>Medium</dt>
            <dd>{work.medium}</dd>
            {work.series ? (
              <>
                <dt>Series</dt>
                <dd>
                  <Link to="/works?medium=Encaustic">{work.series}</Link>
                </dd>
              </>
            ) : null}
            {sizeLine(work) ? (
              <>
                <dt>Size</dt>
                <dd>{sizeLine(work)}</dd>
              </>
            ) : null}
            {work.year ? (
              <>
                <dt>Year</dt>
                <dd>{work.year}</dd>
              </>
            ) : null}
            <dt>Status</dt>
            <dd>{work.sold ? "Sold" : "Enquire only"}</dd>
          </motion.dl>
          <motion.div className="btns" {...fade(1.2)}>
            <Magnetic>
              <WhatsAppLink className="btn wa" message={work.sold ? messages.general : messages.artworkShort(work.title)}>
                Enquire on WhatsApp
              </WhatsAppLink>
            </Magnetic>
            <Magnetic>
              <Link className="btn" to="/works">
                All works
              </Link>
            </Magnetic>
          </motion.div>
        </div>
      </section>
      <nav className="pager" aria-label="More works">
        <Link to={`/works/${prev.slug}`}>
          <span className="eyebrow">← Previous</span>
          <b>{prev.title}</b>
        </Link>
        <Link to={`/works/${next.slug}`}>
          <span className="eyebrow">Next →</span>
          <b>{next.title}</b>
        </Link>
      </nav>
    </>
  );
}

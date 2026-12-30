import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Reveal, SplitWords, ease } from "../components/Motion";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { copy, messages } from "../content/site";
import { mediums, sizeLine, works, type Medium, type Work } from "../content/works";

function useColumns() {
  const get = () => (window.innerWidth < 640 ? 1 : window.innerWidth < 1000 ? 2 : 3);
  const [cols, setCols] = useState(get);
  useEffect(() => {
    const onResize = () => setCols(get());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return cols;
}

export function Works() {
  const [params, setParams] = useSearchParams();
  const asked = params.get("medium");
  const filter: Medium | "All" = mediums.includes(asked as Medium) ? (asked as Medium) : "All";
  const visible = filter === "All" ? works : works.filter((w) => w.medium === filter);
  const cols = useColumns();
  const columns: Work[][] = Array.from({ length: cols }, () => []);
  visible.forEach((w, i) => columns[i % cols].push(w));

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1 className="display page-title">
            <SplitWords text={copy.works.title} />
          </h1>
          <LayoutGroup id="filters">
            <motion.div
              className="filters"
              role="group"
              aria-label="Filter works by medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.5 }}
            >
              {mediums.map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={filter === m}
                  onClick={() => setParams(m === "All" ? {} : { medium: m }, { replace: true })}
                >
                  {filter === m ? (
                    <motion.span layoutId="pill" className="pill" transition={{ duration: 0.6, ease }} />
                  ) : null}
                  <span>{m}</span>
                </button>
              ))}
            </motion.div>
          </LayoutGroup>
        </div>
        <Reveal delay={0.4}>
          <p className="prose">{copy.works.intro}</p>
        </Reveal>
      </div>

      {filter === "Encaustic" ? (
        <Reveal as="section" className="series">
          <div>
            <p className="eyebrow">{copy.works.series.eyebrow}</p>
            <h2 className="display">{copy.works.series.title}</h2>
          </div>
          <div>
            {copy.works.series.text.map((p) => (
              <p className="prose" key={p}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>
      ) : null}

      <LayoutGroup id="wall">
        <div className="wall" aria-live="polite">
          {columns.map((col, c) => (
            <div className="wall-col" key={c}>
              <AnimatePresence mode="popLayout">
                {col.map((work, i) => (
                  <Tile key={work.slug} work={work} delay={(c + i) * 0.08} />
                ))}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </LayoutGroup>
    </div>
  );
}

function Tile({ work, delay }: { work: Work; delay: number }) {
  return (
    <motion.figure
      layout
      className="tile"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.4 } }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 1, ease, delay: Math.min(delay, 0.5), layout: { duration: 0.9, ease } }}
    >
      <Link className="img" to={`/works/${work.slug}`}>
        <img src={work.image} alt={work.alt} loading="lazy" />
      </Link>
      <figcaption>
        <b>
          {work.title}
          {sizeLine(work) ? <small>{sizeLine(work)}</small> : null}
        </b>
        <span>
          {work.medium} ·{" "}
          {work.sold ? (
            "Sold"
          ) : (
            <WhatsAppLink className="enq" message={messages.artwork(work.title)}>
              Enquire
            </WhatsAppLink>
          )}
        </span>
      </figcaption>
    </motion.figure>
  );
}

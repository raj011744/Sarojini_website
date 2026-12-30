import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Magnetic, Reveal, SplitWords, ease } from "../components/Motion";
import { PartnerBand } from "../components/Partner";
import { WhatsAppLink } from "../components/WhatsAppLink";
import { copy, messages, site } from "../content/site";
import { getWork, sizeLine, works, type Work } from "../content/works";

const pick = (slug: string) => getWork(slug)!;

export function Home() {
  return (
    <>
      <Hero />
      <Quote />
      <Corridor />
      <Mediums />
      <Artist />
      <Offers />
      <PartnerBand />
      <Cta />
    </>
  );
}

/* ---------- Hero: paintings laid loose on a table, drifting with scroll and cursor ---------- */

const floats = [
  { work: "moroccan-door", cls: "f1", depth: 0.6, rot: -2 },
  { work: "lotus-pond", cls: "f2", depth: 1, rot: 4 },
  { work: "kingfisher", cls: "f3", depth: 1.4, rot: -5 },
  { work: "sedona-red-rocks", cls: "f4", depth: 1.8, rot: 6 },
  { work: "flame", cls: "f5", depth: 2.2, rot: 3 },
];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mx = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const copyFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="hero"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div className="wash" />
      <motion.div className="hero-copy" style={{ y: copyY, opacity: copyFade }}>
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          {site.studio} — {site.artist}
        </motion.p>
        <h1 className="display">
          <SplitWords text={copy.home.headline} accent={["held"]} delay={0.7} stagger={0.09} />
        </h1>
        <motion.p
          className="lede"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 1.3 }}
        >
          {copy.home.subhead}
        </motion.p>
        <motion.div
          className="btns"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 1.5 }}
        >
          <Magnetic>
            <Link className="btn ink" to="/works">
              View works
            </Link>
          </Magnetic>
          <Magnetic>
            <WhatsAppLink message={messages.general}>Enquire on WhatsApp</WhatsAppLink>
          </Magnetic>
        </motion.div>
      </motion.div>

      <div className="hero-stage">
        {floats.map((f, i) => (
          <Float key={f.work} {...f} index={i} mx={mx} my={my} progress={scrollYProgress} />
        ))}
      </div>

      <motion.div
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <motion.i
          animate={{ scaleX: [0.2, 1, 0.2] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        Scroll slowly
      </motion.div>
    </section>
  );
}

function Float({
  work,
  cls,
  depth,
  rot,
  index,
  mx,
  my,
  progress,
}: (typeof floats)[number] & {
  index: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  progress: MotionValue<number>;
}) {
  const w = pick(work);
  const x = useTransform(mx, (v) => v * depth * -36);
  // the hero is short on phones, so a full-strength drift would leave an empty gap
  const drift = window.innerWidth < 980 ? 50 : 220;
  const scrollY = useTransform(progress, [0, 1], [0, -depth * drift]);
  const y = useTransform([my, scrollY], ([m, s]) => (m as number) * depth * -28 + (s as number));
  const rotate = useTransform(progress, [0, 1], [rot, rot + depth * 4 * (index % 2 ? 1 : -1)]);

  return (
    <motion.div className={`float ${cls}`} style={{ x, y, rotate, zIndex: index === 0 ? 1 : 2 }}>
      <motion.div
        className="sheet"
        initial={{ opacity: 0, y: 120, rotate: rot * 3, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        transition={{ duration: 1.6, ease, delay: 0.4 + index * 0.14 }}
      >
        {/* gentle float, as if resting on water */}
        <motion.div
          style={{ width: "100%", height: "100%" }}
          animate={{ y: [0, -8 - index * 2, 0] }}
          transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <Link to={`/works/${w.slug}`} aria-label={w.title} tabIndex={-1}>
            <img src={w.image} alt={w.alt} />
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Quote: words take ink as you scroll through ---------- */

function Quote() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const words = site.quote.split(" ");
  return (
    <section ref={ref} className="quote">
      <Reveal y={20}>
        <div className="mark" aria-hidden>
          “
        </div>
      </Reveal>
      <blockquote aria-label={site.quote}>
        {words.map((word, i) => (
          <InkWord key={i} word={word} i={i} n={words.length} progress={scrollYProgress} />
        ))}
      </blockquote>
      <Reveal delay={0.2} y={20}>
        <cite>— {site.artist}</cite>
      </Reveal>
    </section>
  );
}

function InkWord({ word, i, n, progress }: { word: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(progress, [start, start + 1 / n], [0.14, 1]);
  const blur = useTransform(progress, [start, start + 1 / n], ["blur(3px)", "blur(0px)"]);
  return (
    <motion.span aria-hidden style={{ opacity, filter: blur, display: "inline-block", marginRight: "0.25em" }}>
      {word}
    </motion.span>
  );
}

/* ---------- Corridor: vertical scroll walks you sideways past a gallery wall ---------- */

// px of scroll per px the paintings move: higher is slower
const CORRIDOR_SLOWNESS = 2.5;

function Corridor() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [index, setIndex] = useState(1);
  const pieces = copy.home.corridorWorks.map(pick);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 30 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setIndex(Math.min(pieces.length, Math.floor(p * pieces.length) + 1)),
  );

  return (
    <section ref={section} className="corridor" style={{ height: `calc(100vh + ${distance * CORRIDOR_SLOWNESS}px)` }}>
      <div className="corridor-sticky">
        <div className="corridor-head">
          <h2 className="display">
            <SplitWords text={copy.home.corridor[0]} inView />
            <br />
            <em>
              <SplitWords text={copy.home.corridor[1]} inView delay={0.2} />
            </em>
          </h2>
          <span className="counter" aria-hidden>
            {String(index).padStart(2, "0")} / {String(pieces.length).padStart(2, "0")} — scroll →
          </span>
        </div>
        <motion.div ref={track} className="track" style={{ x }}>
          {pieces.map((w, i) => (
            <Piece key={w.slug} work={w} i={i} />
          ))}
        </motion.div>
        <div className="corridor-bar" aria-hidden>
          <motion.span style={{ scaleX: smooth }} />
        </div>
      </div>
    </section>
  );
}

function Piece({ work, i }: { work: Work; i: number }) {
  return (
    <motion.figure
      className="piece"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease, delay: Math.min(i, 4) * 0.1 }}
    >
      <Link to={`/works/${work.slug}`}>
        {/* not lazy: the corridor's scroll length depends on these widths */}
        <img src={work.image} alt={work.alt} />
      </Link>
      <p>
        <b>
          {work.title}
          {sizeLine(work) ? <small>{sizeLine(work)}</small> : null}
        </b>
        <span>{work.medium}</span>
      </p>
    </motion.figure>
  );
}

/* ---------- Mediums: three panels, the one you look at opens ---------- */

function Mediums() {
  const [active, setActive] = useState(1);
  return (
    <section className="mediums" aria-label="Browse by medium">
      {copy.home.mediums.map((m, i) => {
        const count = works.filter((w) => w.medium === m.medium).length;
        const open = active === i;
        return (
          <motion.div
            key={m.medium}
            className="med"
            animate={{ flexGrow: open ? 2.2 : 1 }}
            transition={{ duration: 1, ease }}
            onHoverStart={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <Link to={`/works?medium=${m.medium}`} aria-label={`${m.medium}: ${count} works`}>
              <motion.img
                src={m.image}
                alt=""
                loading="lazy"
                animate={{ scale: open ? 1.04 : 1.15 }}
                transition={{ duration: 1.6, ease }}
              />
              <div className="label">
                <span className="meta">
                  0{i + 1}
                  <AnimatePresence>
                    {open ? (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        {" "}— {count} works · View
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </span>
                <h3>{m.medium}</h3>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </section>
  );
}

/* ---------- Artist ---------- */

function Artist() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, window.innerWidth < 980 ? 12 : 60]);
  const photoRef = useRef<HTMLDivElement>(null);
  const photoIn = useInView(photoRef, { once: true, amount: 0.25 });
  const [first, last] = site.artist.split(" ");
  return (
    <section ref={ref} className="artist">
      <div className="photo" ref={photoRef}>
        <motion.div
          style={{ height: "100%" }}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={photoIn ? { clipPath: "inset(0 0% 0 0)" } : undefined}
          transition={{ duration: 1.6, ease }}
        >
          <motion.img src="/life/portrait.jpg" alt={site.artist} loading="lazy" style={{ y: photoY, scale: 1.12, originY: 0 }} />
        </motion.div>
      </div>
      <div className="txt">
        <Reveal>
          <p className="eyebrow">The artist</p>
        </Reveal>
        <h2 className="display">
          <SplitWords text={first} inView />
          <br />
          {/* the surname is "written" left to right, like the logo's script */}
          <motion.span
            className="script"
            initial={{ clipPath: "inset(-20% 100% -20% 0)" }}
            animate={photoIn ? { clipPath: "inset(-20% 0% -20% 0)" } : undefined}
            transition={{ duration: 1.8, ease: "easeInOut", delay: 0.4 }}
          >
            {last}
          </motion.span>
        </h2>
        <Reveal delay={0.2}>
          <p>{copy.home.about}</p>
        </Reveal>
        <div className="stats">
          {copy.home.stats.map((s, i) => (
            <Reveal key={s.label} delay={0.3 + i * 0.12}>
              <b>
                <CountUp to={s.value} />
                {s.suffix}
              </b>
              <span className="label">{s.label}</span>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.5}>
          <p className="places">{copy.home.places}</p>
        </Reveal>
        <Reveal delay={0.6}>
          <Link className="text-link" to="/about">
            Read more about Sarojini Datta →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useLayoutEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 2, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

/* ---------- Offers: a painting follows the cursor over each row ---------- */

function Offers() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const offers = copy.home.offers;

  return (
    <section
      ref={ref}
      className="offers"
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set(e.clientX - r.left - 110);
        y.set(e.clientY - r.top - 140);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <h2 className="display">
        <SplitWords text={copy.home.studioTitle} inView />
      </h2>
      <div>
        {offers.map((o, i) => (
          <Reveal key={o.to} delay={i * 0.1}>
            <Link className="offer" to={o.to} onPointerEnter={() => setActive(i)}>
              <span className="n">0{i + 1}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <span className="go" aria-hidden>
                →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
      <motion.div className="peek" style={{ x, y }} aria-hidden>
        <AnimatePresence>
          {active !== null ? (
            <motion.img
              key={active}
              src={offers[active].image}
              alt=""
              initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              exit={{ opacity: 0, scale: 0.85, rotate: 4 }}
              transition={{ duration: 0.5, ease }}
            />
          ) : null}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ---------- Closing invitation ---------- */

function Cta() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="cta">
      <motion.div className="bg" style={{ scale, y }}>
        <img src="/art/lily-pads.jpg" alt="" loading="lazy" />
      </motion.div>
      <div className="inner">
        <Reveal y={20}>
          <p className="eyebrow">{copy.home.cta.eyebrow}</p>
        </Reveal>
        <h2 className="display">
          <SplitWords text={copy.home.cta.lines[0]} inView />
          <br />
          <em>
            <SplitWords text={copy.home.cta.lines[1]} inView delay={0.2} />
          </em>
        </h2>
        <Reveal delay={0.5} y={20}>
          <Magnetic>
            <WhatsAppLink className="btn wa" message={messages.general}>
              Enquire on WhatsApp
            </WhatsAppLink>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

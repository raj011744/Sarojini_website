import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ease } from "./Motion";

export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
      <div className="grain" aria-hidden />
      <Header />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.div key={location.pathname}>
          <motion.main
            id="main"
            initial={{ y: 60 }}
            animate={{ y: 0, transition: { duration: 1.2, ease, delay: 0.15 } }}
          >
            {outlet}
          </motion.main>
          <Footer />
          {/* ink curtain: drops over the old page, lifts off the new one */}
          <motion.div
            className="curtain"
            aria-hidden
            initial={{ scaleY: 1, originY: 0 }}
            animate={{ scaleY: 0, originY: 0, transition: { duration: 0.9, ease, delay: 0.1 } }}
            exit={{ scaleY: 1, originY: 1, transition: { duration: 0.55, ease } }}
          />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}

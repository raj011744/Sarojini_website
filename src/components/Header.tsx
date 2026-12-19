import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { site } from "../content/site";
import { ease } from "./Motion";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { pathname } = useLocation();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      className={scrolled && !open ? "site-header scrolled" : "site-header"}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease, delay: 0.2 }}
    >
      <div className="header-bar">
        <NavLink className="brand" to="/" style={open ? { visibility: "hidden" } : undefined}>
          <img src="/life/logo.jpg" alt="" />
          <span>
            <b>{site.studio}</b>
            <small>{site.artist}</small>
          </span>
        </NavLink>
        <nav className="nav" aria-label="Primary">
          {site.nav.map((item) => (
            <NavLink key={item.to} to={item.to}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive ? <motion.span layoutId="nav-bar" className="bar" transition={{ duration: 0.6, ease }} /> : null}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          style={open ? { color: "var(--paper)" } : undefined}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Primary"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.8, ease }}
          >
            <NavLink to="/">Home</NavLink>
            {site.nav.map((item, i) => (
              <motion.div
                key={item.to}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.06 }}
              >
                <NavLink to={item.to}>{item.label}</NavLink>
              </motion.div>
            ))}
            <p className="meta">
              {site.studio} · {site.artist}
            </p>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

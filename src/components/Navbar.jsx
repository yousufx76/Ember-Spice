import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home",       id: "home",    path: "/"        },
  { label: "About Us",   id: "about",   path: "/#about"  },
  { label: "Menu",       id: "menu",    path: "/menu", dropdown: ["Mains", "Drinks", "Desserts", "Snacks"] },
  { label: "Reviews",    id: "reviews", path: "/#reviews" },
  { label: "Events",     id: "events",  path: "/#events"  },
  { label: "Contact Us", id: "contact", path: "/#contact" },
];

const TEMP_ACCOUNT = {
  email:    "guest@emberandspice.com",
  password: "Guest1234",
};

export default function Navbar() {
  const navigate = useNavigate();
  const [scrolled,     setScrolled]     = useState(false);
  const [activeId,     setActiveId]     = useState("home");
  const [showLogin,    setShowLogin]    = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [copied,       setCopied]       = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // update active section based on scroll position
      const sections = NAV_LINKS.map(l => document.getElementById(l.id)).filter(Boolean);
      const current = sections.findLast(el => el.getBoundingClientRect().top <= 100);
      if (current) setActiveId(current.id);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (link) => {
    if (link.path === "/menu") {
      navigate("/menu");
    } else if (link.path?.startsWith("/#")) {
      const id = link.path.replace("/#", "");
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setShowDropdown(false);
  };

  const copy = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 40px", height: 68,
          background: !scrolled
            ? "rgba(26,10,0,0.6)"
            : "rgba(26,10,0,0.75)",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212,168,67,0.15)" : "none",
          transition: "all 0.4s ease",
        }}
      >
        {/* Logo */}
        <div
          onClick={() => scrollTo({ path: "/" })}
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
        >
          <img src={logo} alt="Ember & Spice" style={{ height: 42, width: 42, objectFit: "contain" }} />
          <span style={{
            fontFamily: "var(--font-heading)", fontSize: "1.1rem",
            fontWeight: 700, color: "var(--color-cream)", letterSpacing: "0.02em",
          }}>
            Ember &amp; Spice
          </span>
        </div>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {NAV_LINKS.map((link) => (
            <div key={link.id} style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <button
                  onClick={() => scrollTo(link)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    color: activeId === link.id ? "var(--color-gold)" : "rgba(255,255,255,0.8)",
                    fontFamily: "var(--font-body)", fontSize: "0.88rem",
                    fontWeight: activeId === link.id ? 600 : 400,
                    letterSpacing: "0.05em", textTransform: "uppercase",
                    padding: "8px 12px", transition: "color 0.2s",
                    borderBottom: activeId === link.id ? "1.5px solid var(--color-gold)" : "1.5px solid transparent",
                  }}
                  onMouseEnter={e => { if (activeId !== link.id) e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { if (activeId !== link.id) e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
                >
                  {link.label}
                </button>

                {link.dropdown && (
                  <button
                    onClick={(e) => { e.stopPropagation(); setShowDropdown(v => !v); }}
                    style={{
                      background: "none", border: "none", cursor: "pointer",
                      color: "rgba(255,255,255,0.7)", fontSize: "0.7rem",
                      padding: "8px 6px 8px 0", lineHeight: 1,
                      transition: "transform 0.2s",
                      transform: showDropdown ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    ▾
                  </button>
                )}
              </div>

              {link.dropdown && (
                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: "absolute", top: "calc(100% + 8px)", left: 0,
                        background: "rgba(26,10,0,0.95)", backdropFilter: "blur(12px)",
                        border: "1px solid rgba(212,168,67,0.2)",
                        borderRadius: 10, overflow: "hidden", minWidth: 160,
                        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                      }}
                    >
                      {link.dropdown.map((item) => (
                        <button
                          key={item}
                          onClick={() => { 
                            navigate(`/menu/${item.toLowerCase()}`); 
                            setShowDropdown(false); 
                          }}
                          style={{
                            display: "block", width: "100%", textAlign: "left",
                            background: "none", border: "none", cursor: "pointer",
                            color: "rgba(255,255,255,0.8)", fontFamily: "var(--font-body)",
                            fontSize: "0.83rem", padding: "10px 18px",
                            letterSpacing: "0.04em", transition: "all 0.15s",
                          }}
                          onMouseEnter={e => {
                            e.currentTarget.style.background = "rgba(212,168,67,0.12)";
                            e.currentTarget.style.color = "var(--color-gold)";
                          }}
                          onMouseLeave={e => {
                            e.currentTarget.style.background = "none";
                            e.currentTarget.style.color = "rgba(255,255,255,0.8)";
                          }}
                        >
                          {item}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* Login Button */}
        <button
          onClick={() => setShowLogin(true)}
          style={{
            background: "var(--color-accent)", color: "#fff",
            border: "none", borderRadius: 999,
            padding: "9px 24px", fontFamily: "var(--font-body)",
            fontSize: "0.85rem", fontWeight: 600,
            cursor: "pointer", letterSpacing: "0.04em",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          Log In
        </button>
      </motion.nav>

      {/* ── LOGIN MODAL ── */}
      <AnimatePresence>
        {showLogin && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowLogin(false)}
              style={{
                position: "fixed", inset: 0, zIndex: 200,
                background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1,    y: 0  }}
              exit={{ opacity: 0, scale: 0.9,    y: 20 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                position: "fixed", inset: 0, zIndex: 201,
                display: "flex", alignItems: "center", justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <div style={{
                background: "var(--color-secondary)", borderRadius: 20,
                padding: "40px 36px", maxWidth: 420, width: "90%",
                border: "1px solid rgba(212,168,67,0.2)",
                boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
                pointerEvents: "all", textAlign: "center", position: "relative",
              }}>
                <button
                  onClick={() => setShowLogin(false)}
                  style={{
                    position: "absolute", top: 16, right: 20,
                    background: "none", border: "none",
                    color: "rgba(255,255,255,0.4)", fontSize: "1.4rem",
                    cursor: "pointer", lineHeight: 1,
                  }}
                >×</button>

                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: "rgba(212,168,67,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px", fontSize: "1.6rem",
                }}>🔐</div>

                <h3 style={{
                  fontFamily: "var(--font-heading)", fontSize: "1.4rem",
                  color: "var(--color-cream)", marginBottom: 10,
                }}>Showcase Project</h3>

                <p style={{
                  fontSize: "0.83rem", color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.7, marginBottom: 28,
                }}>
                  This is an experimental showcase. We haven't built a full login system here 
                </p>



                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)", marginTop: 20, lineHeight: 1.6 }}>
                  We can build a full login system for your project. This is just a demo to show the potential. 🚀
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
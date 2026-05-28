import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import banner0 from "../assets/images/banner.jpg";
import banner1 from "../assets/images/banner1.jpg";
import banner2 from "../assets/images/banner2.jpg";
import banner3 from "../assets/images/banner3.jpg";
import burger from "../assets/images/burger.jpg";
import juice  from "../assets/images/juice.jpg";
import roll   from "../assets/images/roll.jpg";
import sweet  from "../assets/images/sweet.jpg";

const BANNERS = [banner0, banner1, banner2, banner3];

const SLIDES = [
  { heading: ["Where Every Bite", "Tells a Story"],  sub: "Handcrafted meals. Honest ingredients. Unforgettable flavours." },
  { heading: ["Fire-Kissed",      "Flavours"],        sub: "From the grill to your table — bold, smoky, and made with love." },
  { heading: ["A Table for",      "Every Moment"],    sub: "Date nights, family feasts, solo indulgences — we're ready for you." },
  { heading: ["Spice That",       "Lingers"],         sub: "Recipes passed down. Memories made fresh every day." },
];

const STATS = [
  { value: "12+",  label: "Years of Flavour" },
  { value: "284",  label: "Google Reviews"   },
  { value: "4.6★", label: "Average Rating"   },
  { value: "40+",  label: "Menu Items"       },
];

const FOOD = [
  { img: burger, name: "Signature Burgers", desc: "Stacked, smashed & smoky"  },
  { img: juice,  name: "Fresh Juices",      desc: "Cold-pressed, zero fuss"   },
  { img: roll,   name: "Grilled Rolls",     desc: "Wrapped in bold spices"    },
  { img: sweet,  name: "Sweet Endings",     desc: "Because you earned it"     },
];

const TEAM = [
  "https://i.pravatar.cc/40?img=11",
  "https://i.pravatar.cc/40?img=32",
  "https://i.pravatar.cc/40?img=47",
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const timerRef  = useRef(null);
  const navigate  = useNavigate();

  const goTo = (i) => {
    setCurrent(i);
    setAnimKey(k => k + 1);
  };

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % BANNERS.length);
      setAnimKey(k => k + 1);
    }, 3500);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <section id="home" style={{ fontFamily: "var(--font-body)" }}>

      {/* ── HERO ── */}
      <div style={{ position: "relative", height: "100vh", minHeight: 640, overflow: "hidden" }}>

        {/* Background images */}
        {BANNERS.map((src, i) => (
          <motion.img
            key={i} src={src} alt=""
            animate={{ opacity: i === current ? 1 : 0, scale: i === current ? 1 : 1.05 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center",
              zIndex: i === current ? 1 : 0,
            }}
          />
        ))}

        {/* Gradient overlay — stronger at bottom for stats transition */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 2,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.45) 40%, rgba(26,10,0,0.92) 100%)",
        }} />

        {/* Left edge accent line */}
        <div style={{
          position: "absolute", left: 0, top: "15%", bottom: "15%",
          width: 3, background: "var(--color-gold)",
          zIndex: 3, borderRadius: "0 2px 2px 0",
        }} />

        {/* ── HERO CONTENT ── */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 3,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          textAlign: "center", padding: "0 24px",
          paddingTop: "68px",
        }}>

          {/* Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              border: "1px solid var(--color-gold)",
              color: "var(--color-gold)",
              padding: "6px 20px", borderRadius: 999,
              fontSize: 11, letterSpacing: "0.2em",
              textTransform: "uppercase", marginBottom: 28,
              background: "rgba(212,168,67,0.08)",
            }}
          >
            Ember &amp; Spice · Est. 2012
          </motion.div>

          {/* Heading */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={animKey}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0,  filter: "blur(0px)" }}
              exit={{    opacity: 0, y: -30, filter: "blur(4px)" }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
                fontWeight: 700, lineHeight: 1.1,
                margin: "0 0 20px", color: "#fff",
                textShadow: "0 2px 40px rgba(0,0,0,0.3)",
              }}
            >
              {SLIDES[current].heading.map((line, i) => (
                <span key={i} style={{ display: "block" }}>{line}</span>
              ))}
            </motion.h1>
          </AnimatePresence>

          {/* Sub */}
          <AnimatePresence mode="wait">
            <motion.p
              key={animKey + "s"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{    opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
                color: "rgba(255,255,255,0.7)",
                maxWidth: 500, margin: "0 auto 40px",
                lineHeight: 1.8,
              }}
            >
              {SLIDES[current].sub}
            </motion.p>
          </AnimatePresence>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}
          >
            <button
              onClick={() => navigate("/menu")}
              style={{
                background: "var(--color-accent)", color: "#fff",
                border: "none", padding: "14px 36px", borderRadius: 8,
                fontWeight: 600, fontSize: "0.92rem",
                fontFamily: "var(--font-body)",
                cursor: "pointer", letterSpacing: "0.04em",
                boxShadow: "0 4px 24px rgba(200,112,42,0.4)",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(200,112,42,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(200,112,42,0.4)"; }}
            >
              Explore Menu
            </button>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
                border: "1.5px solid rgba(255,255,255,0.4)",
                color: "#fff", padding: "14px 36px", borderRadius: 8,
                fontWeight: 600, fontSize: "0.92rem",
                fontFamily: "var(--font-body)",
                cursor: "pointer", letterSpacing: "0.04em",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.2)"; e.currentTarget.style.borderColor = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)"; }}
            >
              Reserve a Table
            </button>
          </motion.div>
        </div>

        {/* ── SIDE DOTS ── */}
        <div style={{
          position: "absolute", right: 28, top: "50%",
          transform: "translateY(-50%)", zIndex: 4,
          display: "flex", flexDirection: "column",
          gap: 10, alignItems: "center",
        }}>
          {BANNERS.map((_, i) => (
            <button key={i}
              onClick={() => { goTo(i); startTimer(); }}
              style={{
                width: 8, height: i === current ? 32 : 8,
                borderRadius: 999, border: "none", cursor: "pointer", padding: 0,
                background: i === current ? "var(--color-gold)" : "rgba(255,255,255,0.35)",
                transition: "all 0.4s ease",
                boxShadow: i === current ? "0 0 12px rgba(212,168,67,0.6)" : "none",
              }}
            />
          ))}
        </div>

        {/* ── MEET OUR TEAM PILL ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          style={{
            position: "absolute", bottom: 36, right: 32, zIndex: 4,
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(12px)",
            borderRadius: 999, padding: "10px 16px 10px 14px",
            display: "flex", alignItems: "center", gap: 10,
            cursor: "pointer",
            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
            border: "1px solid rgba(255,255,255,0.5)",
          }}
        >
          <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--color-text)", letterSpacing: "0.02em" }}>
            Meet our team
          </span>
          <div style={{ display: "flex" }}>
            {TEAM.map((src, i) => (
              <img key={i} src={src} alt=""
                style={{
                  width: 30, height: 30, borderRadius: "50%",
                  border: "2px solid #fff",
                  marginLeft: i === 0 ? 0 : -8,
                  objectFit: "cover",
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* ── SCROLL HINT ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          style={{
            position: "absolute", bottom: 36, left: "50%",
            transform: "translateX(-50%)", zIndex: 4,
            display: "flex", flexDirection: "column",
            alignItems: "center", gap: 6,
          }}
        >
          <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 1, height: 32, background: "linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)" }}
          />
        </motion.div>
      </div>

      {/* ── STATS BAR ── */}
      <div style={{ background: "var(--color-secondary)", padding: "0 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-around" }}>
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ textAlign: "center", padding: "36px 16px", minWidth: 120, position: "relative" }}
            >
              {/* Divider */}
              {i > 0 && (
                <div style={{
                  position: "absolute", left: 0, top: "25%", bottom: "25%",
                  width: 1, background: "rgba(255,255,255,0.08)",
                }} />
              )}
              <div style={{
                fontFamily: "var(--font-heading)", fontSize: "2.4rem",
                fontWeight: 700, color: "var(--color-gold)", lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{
                fontSize: "0.72rem", color: "rgba(255,255,255,0.4)",
                marginTop: 8, letterSpacing: "0.12em", textTransform: "uppercase",
              }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── FOOD PREVIEW ── */}
      <div style={{ background: "var(--color-bg-light)", padding: "88px 24px 96px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: 52 }}
          >
            <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 12 }}>
              What We Serve
            </p>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, color: "var(--color-text)", margin: "0 0 16px" }}>
              A Little Bit of Everything
            </h2>
            <p style={{ fontSize: "0.92rem", color: "var(--color-muted)", maxWidth: 420, margin: "0 auto", lineHeight: 1.75 }}>
              From fire-kissed mains to cold-pressed drinks — crafted fresh, every single day.
            </p>
          </motion.div>

          {/* Cards */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center", marginBottom: 48 }}>
            {FOOD.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => navigate("/menu")}
                style={{
                  width: "calc(25% - 18px)", minWidth: 200, maxWidth: 260,
                  borderRadius: 20, overflow: "hidden", background: "#fff",
                  cursor: "pointer",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                  transition: "box-shadow 0.3s",
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.15)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "0 4px 24px rgba(0,0,0,0.08)"}
              >
                <div style={{ height: 200, overflow: "hidden", position: "relative" }}>
                  <img src={item.img} alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                  />
                  {/* Subtle overlay on hover */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)" }} />
                </div>
                <div style={{ padding: "16px 20px 20px" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", fontWeight: 600, color: "var(--color-text)", marginBottom: 4 }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: "0.78rem", color: "var(--color-muted)" }}>
                    {item.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: "center" }}
          >
            <button
              onClick={() => navigate("/menu")}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                border: "1.5px solid var(--color-accent)",
                color: "var(--color-accent)", background: "transparent",
                padding: "13px 40px", borderRadius: 8,
                fontSize: "0.9rem", fontWeight: 600,
                fontFamily: "var(--font-body)",
                letterSpacing: "0.05em", cursor: "pointer",
                transition: "all 0.25s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--color-accent)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--color-accent)"; }}
            >
              View Full Menu →
            </button>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
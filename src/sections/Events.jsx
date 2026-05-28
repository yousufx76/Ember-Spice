import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import noodles    from "../assets/images/hot_spicy_noodles.jpg";
import chickenRoll from "../assets/images/spicy_chicken_roll.jpg";
import coffee     from "../assets/images/gaman_coffee_menu.jpg";
import salad      from "../assets/images/salmon_salad_special.jpg";
import oreo       from "../assets/images/oreo_chocolate_shake.jpg";
import milkshake  from "../assets/images/weekend_chocolate_milkshake.jpg";

const EVENTS = [
  { id: 1, img: noodles,     title: "Hot & Spicy Night",         tag: "Event",  desc: "Every Thursday evening — a special hot & spicy menu takeover. Bring your heat tolerance!" },
  { id: 2, img: chickenRoll, title: "25% Off Chicken Rolls",     tag: "Offer",  desc: "This week only — get 25% off on all spicy chicken rolls. Limited time, don't miss out." },
  { id: 3, img: coffee,      title: "Coffee Menu Launch",        tag: "New",    desc: "We've just expanded our coffee menu with 8 new handcrafted brews. Come taste the difference." },
  { id: 4, img: salad,       title: "50% Off Salmon Salad",      tag: "Offer",  desc: "A fresh, healthy deal — 50% off our premium salmon salad every Tuesday and Wednesday." },
  { id: 5, img: oreo,        title: "Oreo Chocolate Shake",      tag: "New",    desc: "Our newest dessert drink is here — the Oreo Chocolate Shake. Rich, creamy and dangerously good." },
  { id: 6, img: milkshake,   title: "Weekend Special Menu",      tag: "Event",  desc: "Every weekend we roll out a special limited menu. Chocolate milkshakes, premium bites and more." },
];

const TAG_COLORS = {
  Event: { bg: "rgba(200,112,42,0.15)", color: "var(--color-accent)" },
  Offer: { bg: "rgba(212,168,67,0.15)", color: "var(--color-gold)"   },
  New:   { bg: "rgba(80,180,100,0.15)", color: "#4caf72"             },
};

export default function Events() {
  const [showModal,    setShowModal]    = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [email,        setEmail]        = useState("");
  const [showSubModal, setShowSubModal] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setShowSubModal(true);
    setEmail("");
  };

  return (
    <section id="events" style={{ background: "var(--color-bg-light)", fontFamily: "var(--font-body)", padding: "100px 40px 80px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 12 }}>
            What's Happening
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--color-text)", margin: "0 0 16px" }}>
            Events &amp; Offers
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--color-muted)", maxWidth: 480, margin: "0 auto", lineHeight: 1.75 }}>
            Stay in the loop — from weekly specials to limited-time deals, there's always something happening at Ember &amp; Spice.
          </p>
        </motion.div>

        {/* ── CARDS GRID ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 72 }}>
          {EVENTS.map((ev, i) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{
                background: "#fff", borderRadius: 20, overflow: "hidden",
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                border: "1px solid rgba(0,0,0,0.04)",
              }}
            >
              {/* Image */}
              <div style={{ height: 220, overflow: "hidden", position: "relative" }}>
                <img
                  src={ev.img} alt={ev.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "scale(1.06)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                />
                {/* Tag badge */}
                <div style={{
                  position: "absolute", top: 14, left: 14,
                  background: TAG_COLORS[ev.tag].bg,
                  border: `1px solid ${TAG_COLORS[ev.tag].color}`,
                  borderRadius: 999, padding: "4px 12px",
                  fontSize: "0.7rem", fontWeight: 700,
                  color: TAG_COLORS[ev.tag].color,
                  letterSpacing: "0.08em", textTransform: "uppercase",
                  backdropFilter: "blur(8px)",
                }}>
                  {ev.tag}
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "20px 22px 24px" }}>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", fontWeight: 700, color: "var(--color-text)", margin: "0 0 8px" }}>
                  {ev.title}
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--color-muted)", lineHeight: 1.7, margin: "0 0 18px" }}>
                  {ev.desc}
                </p>
                <button
                  onClick={() => { setSelectedCard(ev); setShowModal(true); }}
                  style={{
                    background: "none", border: "1.5px solid var(--color-accent)",
                    color: "var(--color-accent)", borderRadius: 999,
                    padding: "8px 20px", fontFamily: "var(--font-body)",
                    fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
                    letterSpacing: "0.04em", transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "var(--color-accent)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--color-accent)"; }}
                >
                  Learn More →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── EMAIL SUBSCRIBE ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: "var(--color-primary)", borderRadius: 24,
            padding: "52px 48px", textAlign: "center",
            boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
          }}
        >
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-gold)", marginBottom: 12 }}>
            Stay Updated
          </p>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, color: "var(--color-cream)", margin: "0 0 12px" }}>
            Never Miss a Deal
          </h3>
          <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.75 }}>
            Subscribe to get notified about upcoming events, exclusive offers, and new menu launches — straight to your inbox.
          </p>

          <form
            onSubmit={handleSubscribe}
            style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}
          >
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 999, padding: "13px 24px",
                color: "var(--color-cream)", fontFamily: "var(--font-body)",
                fontSize: "0.88rem", outline: "none", width: 300,
              }}
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "var(--color-accent)", border: "none",
                borderRadius: 999, padding: "13px 32px",
                color: "#fff", fontFamily: "var(--font-body)",
                fontSize: "0.88rem", fontWeight: 600, cursor: "pointer",
                letterSpacing: "0.04em",
              }}
            >
              Subscribe
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* ── LEARN MORE MODAL ── */}
      <AnimatePresence>
        {showModal && selectedCard && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              style={{
                position: "fixed", inset: 0, zIndex: 201,
                display: "flex", alignItems: "center", justifyContent: "center",
                pointerEvents: "none", padding: "20px",
              }}
            >
              <div style={{
                background: "#fff", borderRadius: 20, overflow: "hidden",
                maxWidth: 460, width: "100%", pointerEvents: "all",
                position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
              }}>
                <button onClick={() => setShowModal(false)}
                  style={{ position: "absolute", top: 14, right: 18, background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: "var(--color-muted)", lineHeight: 1, zIndex: 1 }}
                >×</button>

                <img src={selectedCard.img} alt={selectedCard.title}
                  style={{ width: "100%", height: 200, objectFit: "cover" }}
                />

                <div style={{ padding: "28px 32px", textAlign: "center" }}>
                  <div style={{
                    display: "inline-block",
                    background: TAG_COLORS[selectedCard.tag].bg,
                    border: `1px solid ${TAG_COLORS[selectedCard.tag].color}`,
                    borderRadius: 999, padding: "3px 12px",
                    fontSize: "0.68rem", fontWeight: 700,
                    color: TAG_COLORS[selectedCard.tag].color,
                    letterSpacing: "0.08em", textTransform: "uppercase",
                    marginBottom: 12,
                  }}>
                    {selectedCard.tag}
                  </div>

                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.3rem", fontWeight: 700, color: "var(--color-text)", margin: "0 0 10px" }}>
                    {selectedCard.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--color-muted)", lineHeight: 1.75, marginBottom: 20 }}>
                    {selectedCard.desc}
                  </p>

                  <div style={{
                    background: "rgba(200,112,42,0.08)", border: "1px solid rgba(200,112,42,0.2)",
                    borderRadius: 12, padding: "16px 20px", marginBottom: 20, textAlign: "left",
                  }}>
                    <p style={{ fontSize: "0.8rem", color: "var(--color-muted)", lineHeight: 1.7, margin: 0 }}>
                      🧪 <strong style={{ color: "var(--color-accent)" }}>Showcase Project Notice</strong> — This is a demo event card. In a real project, clicking this would open full event details, booking options, or redirect to an offer page. <strong>We can build all of that for you!</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => setShowModal(false)}
                    style={{
                      background: "var(--color-accent)", border: "none", borderRadius: 999,
                      padding: "11px 32px", color: "#fff", fontFamily: "var(--font-body)",
                      fontSize: "0.88rem", fontWeight: 600, cursor: "pointer",
                    }}
                  >
                    Got it!
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── SUBSCRIBE MODAL ── */}
      <AnimatePresence>
        {showSubModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowSubModal(false)}
              style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              style={{
                position: "fixed", inset: 0, zIndex: 201,
                display: "flex", alignItems: "center", justifyContent: "center",
                pointerEvents: "none", padding: "20px",
              }}
            >
              <div style={{
                background: "var(--color-secondary)", borderRadius: 20, padding: "40px 36px",
                maxWidth: 420, width: "100%", pointerEvents: "all",
                position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
                textAlign: "center", border: "1px solid rgba(212,168,67,0.2)",
              }}>
                <button onClick={() => setShowSubModal(false)}
                  style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: "rgba(255,255,255,0.4)", lineHeight: 1 }}
                >×</button>

                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: "rgba(212,168,67,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px", fontSize: "1.6rem",
                }}>📧</div>

                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", color: "var(--color-cream)", marginBottom: 12 }}>
                  Feature Not Available
                </h3>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, marginBottom: 16 }}>
                  This is an <strong style={{ color: "var(--color-gold)" }}>experimental showcase project</strong> — the email subscription system isn't connected here.
                </p>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.75, marginBottom: 28 }}>
                  💡 Want a real email subscription system with automated newsletters and offer alerts? <strong style={{ color: "var(--color-accent)" }}>We can build that for your project!</strong>
                </p>
                <button
                  onClick={() => setShowSubModal(false)}
                  style={{
                    background: "var(--color-accent)", border: "none", borderRadius: 999,
                    padding: "11px 32px", color: "#fff", fontFamily: "var(--font-body)",
                    fontSize: "0.88rem", fontWeight: 600, cursor: "pointer",
                  }}
                >Got it!</button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
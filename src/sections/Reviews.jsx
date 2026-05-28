import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import review  from "../assets/images/review.jpg";
import review1 from "../assets/images/review1.jpg";
import review2 from "../assets/images/review2.jpg";
import review3 from "../assets/images/review3.jpg";
import review4 from "../assets/images/review4.jpg";
import review5 from "../assets/images/review5.jpg";
import review6 from "../assets/images/review6.jpg";
import review7 from "../assets/images/review7.jpg";
import review8 from "../assets/images/review8.jpg";
import review9 from "../assets/images/review9.jpg";
import review10 from "../assets/images/review10.jpg";

export const ALL_REVIEWS = [
  { id: 1, name: "Arif Rahman",     rating: 5, avatar: "https://i.pravatar.cc/48?img=11", text: "Absolutely incredible experience! The Kacchi Biryani was out of this world — perfectly spiced, tender meat, and the aroma alone was worth the visit. The ambience is warm and luxurious. Will definitely be coming back with the whole family!", images: [review, review1] },
  { id: 2, name: "Nusrat Jahan",    rating: 5, avatar: "https://i.pravatar.cc/48?img=44", text: "The Grilled Chicken and Signature Latte combo was phenomenal. Service was impeccable and the staff were so warm and welcoming. This place truly lives up to its name — every bite really does tell a story.", images: [review2, review3] },
  { id: 3, name: "Tanvir Hossain",  rating: 4, avatar: "https://i.pravatar.cc/48?img=15", text: "Great atmosphere and even better food. The Smash Burger was crispy, juicy and stacked perfectly. The interior design gives a very premium feel. Slightly long wait time but absolutely worth it.", images: [review4, review5] },
  { id: 4, name: "Sadia Islam",     rating: 5, avatar: "https://i.pravatar.cc/48?img=47", text: "I came here for a date night and it was perfect. The lighting, the food, the music — everything was on point. The Celebration Cake for dessert was the highlight of our evening. Highly recommended!", images: [review6, review7] },
  { id: 5, name: "Fahim Chowdhury", rating: 4, avatar: "https://i.pravatar.cc/48?img=18", text: "Ember & Spice has become my go-to restaurant in the city. The Fresh Fruit Juice is incredibly refreshing and the Seekh Kebabs are some of the best I've had. Consistent quality every single visit.", images: [review8, review9] },
  { id: 6, name: "Maliha Akter",    rating: 5, avatar: "https://i.pravatar.cc/48?img=23", text: "Visited with my colleagues for a team lunch and everyone was blown away. The variety on the menu is impressive and every dish we ordered was delicious. The Pasta was creamy perfection. 10/10!", images: [review10, review] },
  { id: 7, name: "Rakib Hassan",    rating: 5, avatar: "https://i.pravatar.cc/48?img=33", text: "The rooftop ambience combined with the fire-kissed flavours makes this place truly special. I had the Kacchi Biryani and Sweet Bites — both were exceptional. This is luxury dining done right.", images: [review1, review2] },
  { id: 8, name: "Tasnim Sultana",  rating: 4, avatar: "https://i.pravatar.cc/48?img=56", text: "Wonderful place for a family dinner. The kids loved the Smash Burger and I personally adored the Scoops of Heaven ice cream. Very reasonable pricing for the quality you get. A hidden gem!", images: [review3, review4] },
];

function Stars({ count, size = 16 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ fontSize: size, color: i <= count ? "#f5a623" : "rgba(0,0,0,0.15)" }}>★</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [autoIdx,    setAutoIdx]    = useState(0);
  const [autoKey,    setAutoKey]    = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setAutoIdx(i => (i + 1) % ALL_REVIEWS.length);
      setAutoKey(k => k + 1);
    }, 4000);
    return () => clearInterval(timerRef.current);
  }, []);

  const featured = ALL_REVIEWS[autoIdx];

  return (
    <section id="reviews" style={{ background: "var(--color-bg-section)", fontFamily: "var(--font-body)", padding: "100px 40px 80px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 12 }}>
            What People Say
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--color-text)", margin: "0 0 24px" }}>
            Stories From Our Guests
          </h2>

          {/* Stats pills */}
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 24 }}>
            {[
              { label: "⭐ Average Rating", value: "4.6 / 5" },
              { label: "😊 Happy Guests",   value: "490+"    },
              { label: "📝 Google Reviews", value: "284"     },
            ].map((s, i) => (
              <div key={i} style={{
                background: "rgba(200,112,42,0.1)", border: "1px solid rgba(200,112,42,0.2)",
                borderRadius: 999, padding: "10px 24px",
                display: "flex", alignItems: "center", gap: 10,
              }}>
                <span style={{ fontSize: "0.82rem", color: "var(--color-muted)" }}>{s.label}</span>
                <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--color-accent)" }}>{s.value}</span>
              </div>
            ))}
          </div>

          {/* Buttons row */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => navigate("/reviews")}
              style={{
                background: "var(--color-accent)", border: "none",
                color: "#fff", borderRadius: 999,
                padding: "10px 28px", fontFamily: "var(--font-body)",
                fontSize: "0.83rem", fontWeight: 600, cursor: "pointer",
                letterSpacing: "0.04em", transition: "opacity 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              See All Reviews
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              style={{
                background: "none", border: "1.5px solid var(--color-accent)",
                color: "var(--color-accent)", borderRadius: 999,
                padding: "10px 28px", fontFamily: "var(--font-body)",
                fontSize: "0.83rem", fontWeight: 600, cursor: "pointer",
                letterSpacing: "0.04em", transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "var(--color-accent)"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "var(--color-accent)"; }}
            >
              + Add a Review
            </button>
          </div>
        </motion.div>

        {/* ── AUTO SLIDING FEATURED REVIEW ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            background: "#fff", borderRadius: 24, padding: "48px 56px",
            boxShadow: "0 4px 32px rgba(0,0,0,0.08)", textAlign: "center",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={autoKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <img src={featured.avatar} alt={featured.name}
                style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", marginBottom: 14, border: "3px solid var(--color-accent)" }}
              />
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", fontWeight: 600, color: "var(--color-text)", marginBottom: 8 }}>
                {featured.name}
              </div>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
                <Stars count={featured.rating} size={20} />
              </div>
              <p style={{ fontSize: "1.05rem", color: "var(--color-muted)", lineHeight: 1.85, maxWidth: 640, margin: "0 auto", fontStyle: "italic" }}>
                "{featured.text}"
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
            {ALL_REVIEWS.map((_, i) => (
              <button key={i}
                onClick={() => { setAutoIdx(i); setAutoKey(k => k + 1); }}
                style={{
                  width: i === autoIdx ? 24 : 8, height: 8, borderRadius: 999,
                  background: i === autoIdx ? "var(--color-accent)" : "rgba(0,0,0,0.15)",
                  border: "none", cursor: "pointer", padding: 0, transition: "all 0.3s",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── ADD REVIEW MODAL ── */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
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
                maxWidth: 440, width: "100%", pointerEvents: "all",
                position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
                textAlign: "center", border: "1px solid rgba(212,168,67,0.2)",
              }}>
                <button onClick={() => setShowAddModal(false)}
                  style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: "rgba(255,255,255,0.4)", lineHeight: 1 }}
                >×</button>

                <div style={{
                  width: 56, height: 56, borderRadius: "50%",
                  background: "rgba(212,168,67,0.15)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 20px", fontSize: "1.6rem",
                }}>✍️</div>

                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", color: "var(--color-cream)", marginBottom: 12 }}>
                  Feature Not Available
                </h3>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, marginBottom: 16 }}>
                  This is an <strong style={{ color: "var(--color-gold)" }}>experimental showcase project</strong> — we haven't built a live review system here.
                </p>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, marginBottom: 16 }}>
                  The reviews you see are <strong style={{ color: "var(--color-gold)" }}>hardcoded demo reviews</strong> created to show you how the feature would look and feel in real life.
                </p>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.75, marginBottom: 28 }}>
                  💡 Want a real review system with user submissions, photo uploads, and Google Reviews sync? <strong style={{ color: "var(--color-accent)" }}>We can build that for your project!</strong>
                </p>
                <button
                  onClick={() => setShowAddModal(false)}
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
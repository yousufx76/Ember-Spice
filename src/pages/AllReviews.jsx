import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ALL_REVIEWS } from "../sections/Reviews";

function Stars({ count, size = 16 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ fontSize: size, color: i <= count ? "#f5a623" : "rgba(0,0,0,0.15)" }}>★</span>
      ))}
    </div>
  );
}

export default function AllReviews() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg-light)", padding: "100px 40px 80px", fontFamily: "var(--font-body)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 48 }}
        >
          <button
            onClick={() => navigate("/")}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "var(--color-accent)", fontSize: "0.82rem",
              fontFamily: "var(--font-body)", letterSpacing: "0.05em",
              marginBottom: 16, display: "flex", alignItems: "center", gap: 6, padding: 0,
            }}
          >
            ← Back to Home
          </button>

          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 12 }}>
              All Reviews
            </p>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--color-text)", margin: "0 0 8px" }}>
              What Our Guests Say
            </h2>
            <p style={{ fontSize: "0.9rem", color: "var(--color-muted)" }}>
              {ALL_REVIEWS.length} reviews · ⭐ 4.6 average · 284 on Google
            </p>
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
          {ALL_REVIEWS.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelected(r)}
              style={{
                background: "#fff", borderRadius: 16, padding: "20px 24px",
                cursor: "pointer", boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
                border: "1px solid rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <img src={r.avatar} alt={r.name}
                  style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover", border: "2px solid var(--color-accent)" }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--color-text)" }}>{r.name}</div>
                  <Stars count={r.rating} size={13} />
                </div>
              </div>

              <p style={{
                fontSize: "0.83rem", color: "var(--color-muted)", lineHeight: 1.7,
                marginBottom: 14, display: "-webkit-box",
                WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
              }}>
                {r.text}
              </p>

              <div style={{ display: "flex", gap: 8 }}>
                {r.images.map((img, j) => (
                  <img key={j} src={img} alt=""
                    style={{ width: 72, height: 60, borderRadius: 8, objectFit: "cover" }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── REVIEW DETAIL POPUP ── */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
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
                background: "#fff", borderRadius: 20, padding: "36px",
                maxWidth: 520, width: "100%", pointerEvents: "all",
                position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
              }}>
                <button onClick={() => setSelected(null)}
                  style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: "var(--color-muted)", lineHeight: 1 }}
                >×</button>

                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                  <img src={selected.avatar} alt={selected.name}
                    style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", border: "3px solid var(--color-accent)" }}
                  />
                  <div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 600, color: "var(--color-text)" }}>{selected.name}</div>
                    <Stars count={selected.rating} size={15} />
                  </div>
                </div>

                <p style={{ fontSize: "0.9rem", color: "var(--color-muted)", lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>
                  "{selected.text}"
                </p>

                <div style={{ display: "flex", gap: 10 }}>
                  {selected.images.map((img, i) => (
                    <img key={i} src={img} alt=""
                      style={{ flex: 1, height: 140, borderRadius: 12, objectFit: "cover" }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
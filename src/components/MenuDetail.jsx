import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { ALL_ITEMS } from "./MenuGrid";

export default function MenuDetail() {
  const { category, id } = useParams();
  const navigate         = useNavigate();
  const item             = ALL_ITEMS.find(i => i.id === parseInt(id));
  const [imgIndex, setImgIndex] = useState(0);
  const [qty,      setQty]      = useState(1);
  const [added,    setAdded]    = useState(false);

  if (!item) return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "var(--color-text)", textAlign: "center" }}>
        <p style={{ fontSize: "1.2rem", marginBottom: 16 }}>Item not found</p>
        <button onClick={() => navigate("/")} style={{ background: "var(--color-accent)", border: "none", borderRadius: 999, padding: "10px 24px", color: "#fff", cursor: "pointer", fontFamily: "var(--font-body)" }}>
          Back to Menu
        </button>
      </div>
    </div>
  );

  const others = ALL_ITEMS.filter(i => i.id !== item.id && i.category === item.category);

  const addToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg-light)", padding: "100px 40px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Back */}
        <button
          onClick={() => navigate(`/menu/${category}`)}
          style={{
            background: "none", border: "none", cursor: "pointer",
            color: "var(--color-accent)", fontSize: "0.82rem",
            fontFamily: "var(--font-body)", letterSpacing: "0.05em",
            marginBottom: 32, display: "flex", alignItems: "center", gap: 6, padding: 0,
          }}
        >
          ← Back to {category?.charAt(0).toUpperCase() + category?.slice(1)}
        </button>

        <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>

          {/* ── LEFT: Main detail ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              flex: 1, background: "#fff", borderRadius: 20, overflow: "hidden",
              boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
            }}
          >
            {/* Image slider */}
            <div style={{ position: "relative", height: 400, overflow: "hidden" }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={imgIndex}
                  src={item.images[imgIndex]}
                  alt={item.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
                />
              </AnimatePresence>

              {item.images.length > 1 && (
                <>
                  <button
                    onClick={() => setImgIndex(i => (i - 1 + item.images.length) % item.images.length)}
                    style={{
                      position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", zIndex: 2,
                      background: "rgba(0,0,0,0.4)", border: "none", borderRadius: "50%",
                      width: 40, height: 40, cursor: "pointer", color: "#fff",
                      fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center",
                    }}
                  >‹</button>
                  <button
                    onClick={() => setImgIndex(i => (i + 1) % item.images.length)}
                    style={{
                      position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", zIndex: 2,
                      background: "rgba(0,0,0,0.4)", border: "none", borderRadius: "50%",
                      width: 40, height: 40, cursor: "pointer", color: "#fff",
                      fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center",
                    }}
                  >›</button>
                </>
              )}

              <div style={{
                position: "absolute", bottom: 12, left: "50%", transform: "translateX(-50%)",
                display: "flex", gap: 6, zIndex: 2,
              }}>
                {item.images.map((_, i) => (
                  <button key={i} onClick={() => setImgIndex(i)}
                    style={{
                      width: i === imgIndex ? 20 : 7, height: 7,
                      borderRadius: 999, border: "none", cursor: "pointer", padding: 0,
                      background: i === imgIndex ? "var(--color-gold)" : "rgba(255,255,255,0.6)",
                      transition: "all 0.3s",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Info */}
            <div style={{ padding: "28px 32px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 700, color: "var(--color-text)", margin: 0 }}>
                  {item.name}
                </h2>
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 700, color: "var(--color-accent)" }}>
                  ৳{item.price}
                </span>
              </div>

              <p style={{ fontSize: "0.9rem", color: "var(--color-muted)", lineHeight: 1.75, marginBottom: 28 }}>
                {item.desc}
              </p>

              {/* Qty + Add to cart */}
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{
                  display: "flex", alignItems: "center",
                  background: "rgba(0,0,0,0.04)", border: "1px solid rgba(0,0,0,0.1)",
                  borderRadius: 999, overflow: "hidden",
                }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}
                    style={{ background: "none", border: "none", color: "var(--color-text)", padding: "10px 16px", cursor: "pointer", fontSize: "1rem" }}>−</button>
                  <span style={{ color: "var(--color-text)", fontSize: "0.9rem", fontWeight: 600, padding: "0 4px", minWidth: 24, textAlign: "center" }}>{qty}</span>
                  <button onClick={() => setQty(q => q + 1)}
                    style={{ background: "none", border: "none", color: "var(--color-text)", padding: "10px 16px", cursor: "pointer", fontSize: "1rem" }}>+</button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={addToCart}
                  style={{
                    flex: 1, background: added ? "var(--color-gold)" : "var(--color-accent)",
                    border: "none", borderRadius: 999, padding: "12px 24px",
                    color: "#fff", fontFamily: "var(--font-body)",
                    fontSize: "0.9rem", fontWeight: 600, cursor: "pointer",
                    transition: "background 0.3s", letterSpacing: "0.03em",
                  }}
                >
                  {added ? "✓ Added to Cart!" : `Add to Cart — ৳${item.price * qty}`}
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT: Other options ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ width: 280, flexShrink: 0 }}
          >
            <h4 style={{
              fontFamily: "var(--font-heading)", fontSize: "1rem",
              color: "var(--color-text)", marginBottom: 16, letterSpacing: "0.05em",
            }}>
              More in {item.category}
            </h4>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {others.map((other, i) => (
                <motion.div
                  key={other.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  whileHover={{ x: 4 }}
                  onClick={() => navigate(`/menu/${category}/${other.id}`)}
                  style={{
                    background: "#fff", border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 12, overflow: "hidden",
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 12,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  }}
                >
                  <img src={other.images[0]} alt={other.name}
                    style={{ width: 64, height: 64, objectFit: "cover", flexShrink: 0 }}
                  />
                  <div style={{ padding: "8px 12px 8px 0" }}>
                    <div style={{ fontSize: "0.82rem", color: "var(--color-text)", fontWeight: 500, marginBottom: 4 }}>
                      {other.name}
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "var(--color-accent)", fontWeight: 600 }}>
                      ৳{other.price}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
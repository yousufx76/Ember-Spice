import { motion } from "framer-motion";
import aboutImage from "../assets/aboutimage.jpg";

export default function About() {
  return (
    <section id="about" style={{
      minHeight: "100vh", background: "var(--color-bg-light)",
      display: "flex", alignItems: "center",
      fontFamily: "var(--font-body)", overflow: "hidden",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "80px 40px",
        display: "flex", alignItems: "center", gap: 80, width: "100%",
      }}>

        {/* ── LEFT: Image ── */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ flex: "0 0 380px", position: "relative" }}
        >
          {/* Decorative border behind image */}
          <div style={{
            position: "absolute", top: 20, left: 20,
            width: "100%", height: "100%",
            border: "2px solid var(--color-gold)",
            borderRadius: 20, zIndex: 0,
          }} />

          <img
            src={aboutImage}
            alt="About Ember & Spice"
            style={{
              width: "100%", height: 520,
              objectFit: "cover", objectPosition: "center",
              borderRadius: 20, position: "relative", zIndex: 1,
              boxShadow: "0 24px 64px rgba(0,0,0,0.15)",
            }}
          />

          {/* Floating years badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{
              position: "absolute", bottom: -24, left: -24, zIndex: 2,
              background: "var(--color-accent)", borderRadius: 16,
              padding: "20px 24px", textAlign: "center",
              boxShadow: "0 8px 32px rgba(200,112,42,0.4)",
            }}
          >
            <div style={{
              fontFamily: "var(--font-heading)", fontSize: "2.2rem",
              fontWeight: 700, color: "#fff", lineHeight: 1,
            }}>12+</div>
            <div style={{
              fontSize: "0.72rem", color: "rgba(255,255,255,0.85)",
              textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 4,
            }}>Years of<br />Flavour</div>
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Content ── */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ flex: 1 }}
        >
          {/* Label */}
          <p style={{
            fontSize: "0.72rem", letterSpacing: "0.22em",
            textTransform: "uppercase", color: "var(--color-accent)",
            marginBottom: 14,
          }}>
            Our Story
          </p>

          {/* Heading */}
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700, color: "var(--color-text)",
            lineHeight: 1.2, margin: "0 0 24px",
          }}>
            More Than a Meal,<br />It's a Memory
          </h2>

          {/* Paragraph */}
          <p style={{
            fontSize: "0.95rem", color: "var(--color-muted)",
            lineHeight: 1.85, marginBottom: 16, maxWidth: 480,
          }}>
            Ember & Spice was born from a simple belief — that food should tell a story. Since 2012, we've been serving handcrafted meals rooted in tradition, made with honest ingredients, and presented with love.
          </p>
          <p style={{
            fontSize: "0.95rem", color: "var(--color-muted)",
            lineHeight: 1.85, marginBottom: 40, maxWidth: 480,
          }}>
            From family recipes passed down through generations to bold new flavours inspired by the world — every dish on our menu has a story worth savouring.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {/* Meet our team */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                background: "var(--color-accent)", color: "#fff",
                border: "none", borderRadius: 999,
                padding: "12px 24px", fontFamily: "var(--font-body)",
                fontSize: "0.85rem", fontWeight: 600,
                cursor: "pointer", letterSpacing: "0.03em",
              }}
            >
              Meet Our Team
            </motion.button>

            {/* Google location */}
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "transparent",
                border: "1.5px solid var(--color-accent)",
                color: "var(--color-accent)", borderRadius: 999,
                padding: "12px 24px", fontFamily: "var(--font-body)",
                fontSize: "0.85rem", fontWeight: 600,
                cursor: "pointer", letterSpacing: "0.03em",
                textDecoration: "none", display: "inline-block",
              }}
            >
              📍 Google Location
            </motion.a>

            {/* Our journey */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: "transparent",
                border: "1.5px solid var(--color-muted)",
                color: "var(--color-muted)", borderRadius: 999,
                padding: "12px 24px", fontFamily: "var(--font-body)",
                fontSize: "0.85rem", fontWeight: 600,
                cursor: "pointer", letterSpacing: "0.03em",
              }}
            >
              Our Journey
            </motion.button>
          </div>

          {/* Mini stats row */}
          <div style={{
            display: "flex", gap: 40, marginTop: 48,
            paddingTop: 32, borderTop: "1px solid rgba(0,0,0,0.08)",
          }}>
            {[
              { value: "284", label: "Happy Reviews" },
              { value: "40+", label: "Menu Items"    },
              { value: "4.6★", label: "Avg Rating"  },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
              >
                <div style={{
                  fontFamily: "var(--font-heading)", fontSize: "1.8rem",
                  fontWeight: 700, color: "var(--color-accent)", lineHeight: 1,
                }}>
                  {s.value}
                </div>
                <div style={{
                  fontSize: "0.72rem", color: "var(--color-muted)",
                  textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 4,
                }}>
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
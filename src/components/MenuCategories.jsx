import { motion } from "framer-motion";

import pasta from "../assets/images/pasta.jpg";
import kacchibiryani from "../assets/images/kacchibiryani.jpg";
import kebab from "../assets/images/kebab.jpg";
import grilledchicken from "../assets/images/grilledchicken.jpg";
import coffee from "../assets/images/coffee.jpg";
import juice from "../assets/images/juice.jpg";
import icecream from "../assets/images/icecream.jpg";
import cakes from "../assets/images/cakes.jpg";
import burger from "../assets/images/burger.jpg";
import roll from "../assets/images/roll.jpg";
import sandwich from "../assets/images/sandwich.jpg";

const CATEGORIES = [
  {
    name: "Mains",
    desc: "Hearty dishes that satisfy",
    count: 16,
    image: pasta,
    subItems: ["Pasta", "Kacchi Biryani", "Kebab", "Grilled Chicken"],
  },
  {
    name: "Drinks",
    desc: "Sip something special",
    count: 8,
    image: coffee,
    subItems: ["Coffee", "Fresh Juices"],
  },
  {
    name: "Desserts",
    desc: "Sweet endings to every story",
    count: 12,
    image: icecream,
    subItems: ["Ice Cream", "Cakes", "Sweets"],
  },
  {
    name: "Snacks",
    desc: "Bold bites, big flavours",
    count: 12,
    image: burger,
    subItems: ["Burgers", "Rolls", "Sandwiches"],
  },
];

export default function MenuCategories({ onSelect }) {
  return (
    <div style={{ background: "var(--color-bg-section)", padding: "100px 40px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p style={{
            fontSize: "0.72rem", letterSpacing: "0.22em",
            textTransform: "uppercase", color: "var(--color-accent)",
            marginBottom: 12,
          }}>
            What We Offer
          </p>
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700, color: "var(--color-text)", margin: "0 0 16px",
          }}>
            Explore Our Menu
          </h2>
          <p style={{
            fontSize: "0.95rem", color: "var(--color-muted)",
            maxWidth: 480, margin: "0 auto", lineHeight: 1.75,
          }}>
            From hearty mains to sweet endings — every item is made fresh, every day.
          </p>
        </motion.div>

        {/* Category Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 24,
        }}>
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => onSelect(cat)}
              style={{
                position: "relative", borderRadius: 20,
                overflow: "hidden", cursor: "pointer",
                height: 280,
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                gridColumn: i === CATEGORIES.length - 1 && CATEGORIES.length % 3 !== 0 ? "span 1" : "auto",
              }}
            >
              {/* Image */}
              <img
                src={cat.image} alt={cat.name}
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", objectPosition: "center",
                  transition: "transform 0.5s ease",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.07)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />

              {/* Overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)",
              }} />

              {/* Count badge */}
              <div style={{
                position: "absolute", top: 16, right: 16,
                background: "rgba(212,168,67,0.9)",
                borderRadius: 999, padding: "4px 12px",
                fontSize: "0.75rem", fontWeight: 700,
                color: "var(--color-primary)", letterSpacing: "0.05em",
              }}>
                {cat.count} items
              </div>

              {/* Content */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 24px" }}>
                <h3 style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.5rem", fontWeight: 700,
                  color: "#fff", margin: "0 0 4px",
                }}>
                  {cat.name}
                </h3>
                <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.65)", margin: "0 0 10px" }}>
                  {cat.desc}
                </p>
                {/* Sub items */}
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {cat.subItems.map(sub => (
                    <span key={sub} style={{
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: 999, padding: "3px 10px",
                      fontSize: "0.68rem", color: "rgba(255,255,255,0.8)",
                      letterSpacing: "0.04em",
                    }}>
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* See More Card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -6 }}
            onClick={() => onSelect({ name: "All" })}
            style={{
              borderRadius: 20, height: 280,
              border: "2px dashed rgba(212,168,67,0.3)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              cursor: "pointer", gap: 12,
              transition: "border-color 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(212,168,67,0.7)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(212,168,67,0.3)"}
          >
            <div style={{
              width: 52, height: 52, borderRadius: "50%",
              background: "rgba(212,168,67,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "1.5rem", color: "var(--color-gold)",
            }}>
              +
            </div>
            <div style={{
              fontFamily: "var(--font-heading)", fontSize: "1.1rem",
              color: "var(--color-gold)", fontWeight: 600,
            }}>
              See All Items
            </div>
            <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.05em" }}>
              48+ dishes available
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
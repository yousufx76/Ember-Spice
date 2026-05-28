import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";

import pasta from "../assets/images/pasta.jpg";
import pasta1 from "../assets/images/pasta1.jpg";
import pasta2 from "../assets/images/pasta2.jpg";
import pasta3 from "../assets/images/pasta3.jpg";
import kacchibiryani from "../assets/images/kacchibiryani.jpg";
import kacchibiryani1 from "../assets/images/kacchibiryani1.jpg";
import kacchibiryani2 from "../assets/images/kacchibiryani2.jpg";
import kacchibiryani3 from "../assets/images/kacchibiryani3.jpg";
import kebab from "../assets/images/kebab.jpg";
import kebab1 from "../assets/images/kebab1.jpg";
import kebab2 from "../assets/images/kebab2.jpg";
import kebab3 from "../assets/images/kebab3.jpg";
import grilledchicken from "../assets/images/grilledchicken.jpg";
import grilledchicken1 from "../assets/images/grilledchicken1.jpg";
import grilledchicken2 from "../assets/images/grilledchicken2.jpg";
import grilledchicken3 from "../assets/images/grilledchicken3.jpg";
import coffee from "../assets/images/coffee.jpg";
import coffee1 from "../assets/images/coffee1.jpg";
import coffee2 from "../assets/images/coffee2.jpg";
import coffee3 from "../assets/images/coffee3.jpg";
import juice from "../assets/images/juice.jpg";
import juice1 from "../assets/images/juice1.jpg";
import juice2 from "../assets/images/juice2.jpg";
import juice3 from "../assets/images/juice3.jpg";
import icecream from "../assets/images/icecream.jpg";
import icecream1 from "../assets/images/icecream1.jpg";
import icecream2 from "../assets/images/icecream2.jpg";
import icecream3 from "../assets/images/icecream3.jpg";
import cakes from "../assets/images/cakes.jpg";
import cakes1 from "../assets/images/cakes1.jpg";
import cakes2 from "../assets/images/cakes2.jpg";
import cakes4 from "../assets/images/cakes4.jpg";
import burger from "../assets/images/burger.jpg";
import burger1 from "../assets/images/burger1.jpg";
import burger2 from "../assets/images/burger2.jpg";
import burger3 from "../assets/images/burger3.jpg";
import roll from "../assets/images/roll.jpg";
import roll1 from "../assets/images/roll1.jpg";
import roll2 from "../assets/images/roll2.jpg";
import roll3 from "../assets/images/roll3.jpg";
import sandwich from "../assets/images/sandwich.jpg";
import sandwich1 from "../assets/images/sandwich1.jpg";
import sandwich2 from "../assets/images/sandwich2.jpg";
import sweet from "../assets/images/sweet.jpg";
import sweet1 from "../assets/images/sweet1.jpg";
import sweet2 from "../assets/images/sweet2.jpg";

export const ALL_ITEMS = [
  { id: 1,  name: "Creamy Alfredo Pasta",  category: "Mains",    price: 320, images: [pasta, pasta1, pasta2, pasta3],                                     desc: "Rich, creamy pasta tossed in house-made alfredo sauce."         },
  { id: 2,  name: "Kacchi Biryani",        category: "Mains",    price: 450, images: [kacchibiryani, kacchibiryani1, kacchibiryani2, kacchibiryani3],     desc: "Slow-cooked aromatic biryani with tender meat."                 },
  { id: 3,  name: "Seekh Kebab",           category: "Mains",    price: 380, images: [kebab, kebab1, kebab2, kebab3],                                     desc: "Juicy minced meat kebabs grilled over charcoal."                },
  { id: 4,  name: "Grilled Chicken",       category: "Mains",    price: 420, images: [grilledchicken, grilledchicken1, grilledchicken2, grilledchicken3], desc: "Fire-grilled chicken marinated in secret spices."               },
  { id: 5,  name: "Signature Latte",       category: "Drinks",   price: 180, images: [coffee, coffee1, coffee2, coffee3],                                 desc: "Smooth espresso with perfectly steamed milk."                   },
  { id: 6,  name: "Fresh Fruit Juice",     category: "Drinks",   price: 120, images: [juice, juice1, juice2, juice3],                                     desc: "Cold-pressed seasonal fruits, zero sugar added."                },
  { id: 7,  name: "Scoops of Heaven",      category: "Desserts", price: 160, images: [icecream, icecream1, icecream2, icecream3],                         desc: "Premium ice cream in seasonal flavours."                        },
  { id: 8,  name: "Celebration Cake",      category: "Desserts", price: 280, images: [cakes, cakes1, cakes2, cakes4],                                     desc: "Decadent layered cakes baked fresh daily."                      },
  { id: 9,  name: "Sweet Bites",           category: "Desserts", price: 140, images: [sweet, sweet1, sweet2, sweet],                                      desc: "Handcrafted sweets made from traditional recipes."              },
  { id: 10, name: "Smash Burger",          category: "Snacks",   price: 260, images: [burger, burger1, burger2, burger3],                                 desc: "Double smash patty with signature sauce and brioche."           },
  { id: 11, name: "Spiced Chicken Roll",   category: "Snacks",   price: 200, images: [roll, roll1, roll2, roll3],                                         desc: "Crispy chicken wrapped in flaky paratha with chutney."          },
  { id: 12, name: "Club Sandwich",         category: "Snacks",   price: 220, images: [sandwich, sandwich1, sandwich2, sandwich],                          desc: "Triple-decker with fresh veggies and grilled chicken."          },
];

const FILTERS = ["All", "Mains", "Drinks", "Desserts", "Snacks"];

export default function MenuGrid() {
  const { category } = useParams();
  const navigate     = useNavigate();
  const [filter, setFilter] = useState(
    category === "all" ? "All"
    : category ? category.charAt(0).toUpperCase() + category.slice(1)
    : "All"
  );
  const [search, setSearch] = useState("");

  const filtered = ALL_ITEMS.filter(item => {
    const matchCat    = filter === "All" || item.category === filter;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg-light)", padding: "100px 40px 60px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 36, flexWrap: "wrap", gap: 16 }}
        >
          <div>
            <button
              onClick={() => navigate("/")}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: "var(--color-accent)", fontSize: "0.82rem",
                fontFamily: "var(--font-body)", letterSpacing: "0.05em",
                marginBottom: 8, display: "flex", alignItems: "center", gap: 6, padding: 0,
              }}
            >
              ← Back to Menu
            </button>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
              fontWeight: 700, color: "var(--color-text)", margin: 0,
            }}>
              {filter === "All" ? "All Items" : filter}
            </h2>
          </div>

          {/* Search */}
          <div style={{ position: "relative" }}>
            <span style={{
              position: "absolute", left: 14, top: "50%",
              transform: "translateY(-50%)",
              color: "var(--color-muted)", fontSize: "0.85rem",
            }}>🔍</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search dishes..."
              style={{
                background: "rgba(0,0,0,0.04)",
                border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: 999, padding: "10px 18px 10px 38px",
                color: "var(--color-text)", fontFamily: "var(--font-body)",
                fontSize: "0.85rem", outline: "none", width: 240,
              }}
            />
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div style={{ display: "flex", gap: 10, marginBottom: 36, flexWrap: "wrap" }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? "var(--color-accent)" : "rgba(0,0,0,0.04)",
                border: filter === f ? "none" : "1px solid rgba(0,0,0,0.1)",
                borderRadius: 999, padding: "8px 20px",
                color: filter === f ? "#fff" : "var(--color-muted)",
                fontFamily: "var(--font-body)", fontSize: "0.82rem",
                cursor: "pointer", fontWeight: filter === f ? 600 : 400,
                transition: "all 0.2s", letterSpacing: "0.04em",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter + search}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                onClick={() => navigate(`/menu/${category}/${item.id}`)}
                style={{
                  background: "#fff", borderRadius: 16, overflow: "hidden",
                  cursor: "pointer", boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
                  border: "1px solid rgba(0,0,0,0.04)",
                }}
              >
                <div style={{ height: 200, overflow: "hidden" }}>
                  <img
                    src={item.images[0]} alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.07)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                  />
                </div>
                <div style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "0.95rem", fontWeight: 600, color: "var(--color-text)" }}>
                    {item.name}
                  </div>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", fontWeight: 700, color: "var(--color-accent)" }}>
                    ৳{item.price}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
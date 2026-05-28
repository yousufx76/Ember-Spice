import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setShowModal(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" style={{ background: "var(--color-bg-section)", fontFamily: "var(--font-body)", padding: "100px 40px 0" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 56 }}
        >
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 12 }}>
            Get In Touch
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "var(--color-text)", margin: "0 0 16px" }}>
            We'd Love to Hear From You
          </h2>
          <p style={{ fontSize: "0.95rem", color: "var(--color-muted)", maxWidth: 480, margin: "0 auto", lineHeight: 1.75 }}>
            Whether it's a reservation, a question, or just a compliment about our food — we're always happy to hear from you.
          </p>
        </motion.div>

        {/* ── MAIN ROW ── */}
        <div style={{ display: "flex", gap: 48, alignItems: "flex-start", marginBottom: 80, flexWrap: "wrap" }}>

          {/* ── LEFT: Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ flex: "1 1 340px" }}
          >
            {[
              { icon: "📍", label: "Address", value: "123 Spice Lane, Gulshan-2\nDhaka 1212, Bangladesh" },
              { icon: "📞", label: "Phone", value: "+880 1700-000000" },
              { icon: "📧", label: "Email", value: "hello@emberandspice.com" },
              { icon: "🕐", label: "Opening Hours", value: "Everyday · 11:00 AM – 11:00 PM" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{
                  display: "flex", gap: 16, alignItems: "flex-start",
                  background: "#fff", borderRadius: 14, padding: "18px 20px",
                  marginBottom: 12, boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                  border: "1px solid rgba(0,0,0,0.04)",
                }}
              >
                <div style={{
                  width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                  background: "rgba(200,112,42,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.2rem",
                }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-muted)", marginBottom: 4 }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "0.88rem", color: "var(--color-text)", fontWeight: 500, lineHeight: 1.6, whiteSpace: "pre-line" }}>
                    {item.value}
                  </div>
                </div>
              </motion.div>
            ))}

            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              {["Facebook", "Instagram", "TikTok"].map((label, i) => (
                <div key={i} style={{
                  flex: 1, background: "#fff", borderRadius: 10,
                  padding: "10px", textAlign: "center",
                  fontSize: "0.72rem", color: "var(--color-muted)",
                  fontWeight: 600, letterSpacing: "0.04em",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  border: "1px solid rgba(0,0,0,0.04)",
                  cursor: "pointer",
                }}>
                  {label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              flex: "2 1 400px", background: "#fff", borderRadius: 20,
              padding: "36px 40px", boxShadow: "0 4px 32px rgba(0,0,0,0.08)",
              border: "1px solid rgba(0,0,0,0.04)",
            }}
          >
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 700, color: "var(--color-text)", margin: "0 0 28px" }}>
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit}>
              <div style={{ display: "flex", gap: 16, marginBottom: 16, flexWrap: "wrap" }}>
                {[
                  { key: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                  { key: "email", label: "Your Email", type: "email", placeholder: "john@example.com" },
                ].map(field => (
                  <div key={field.key} style={{ flex: "1 1 200px" }}>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--color-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                      {field.label}
                    </label>
                    <input
                      required
                      type={field.type}
                      value={form[field.key]}
                      onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                      placeholder={field.placeholder}
                      style={{
                        width: "100%", background: "var(--color-bg-light)",
                        border: "1.5px solid rgba(0,0,0,0.08)",
                        borderRadius: 10, padding: "12px 16px",
                        color: "var(--color-text)", fontFamily: "var(--font-body)",
                        fontSize: "0.88rem", outline: "none",
                        transition: "border-color 0.2s", boxSizing: "border-box",
                      }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--color-muted)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
                  Message
                </label>
                <textarea
                  required
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us about your reservation, feedback, or anything else..."
                  rows={5}
                  style={{
                    width: "100%", background: "var(--color-bg-light)",
                    border: "1.5px solid rgba(0,0,0,0.08)",
                    borderRadius: 10, padding: "12px 16px",
                    color: "var(--color-text)", fontFamily: "var(--font-body)",
                    fontSize: "0.88rem", outline: "none", resize: "vertical",
                    transition: "border-color 0.2s", boxSizing: "border-box",
                  }}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  width: "100%", background: "var(--color-accent)",
                  border: "none", borderRadius: 10, padding: "14px",
                  color: "#fff", fontFamily: "var(--font-body)",
                  fontSize: "0.92rem", fontWeight: 600, cursor: "pointer",
                  letterSpacing: "0.04em",
                }}
              >
                Send Message →
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* ── MAP ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 32px rgba(0,0,0,0.1)" }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.5!2d90.4152!3d23.7925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDQ3JzMzLjAiTiA5MMKwMjQnNTQuNyJF!5e0!3m2!1sen!2sbd!4v1"
            width="100%" height="320" style={{ border: 0, display: "block" }}
            allowFullScreen loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        {/* ── FOOTER ── */}
        <div style={{ padding: "40px 0 32px", textAlign: "center", borderTop: "1px solid rgba(0,0,0,0.08)", marginTop: 48 }}>
          <p style={{ fontSize: "0.82rem", color: "var(--color-muted)", marginBottom: 8 }}>
            © 2024 Ember & Spice · All rights reserved
          </p>
          <p style={{ fontSize: "0.78rem", color: "var(--color-muted)" }}>
            This is an experimental showcase project built by{" "}
            <a 
              href="https://xanin-xz.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: "var(--color-accent)", fontWeight: 600, textDecoration: "none" }}
            >
              XANIN XZ
            </a>
            {" "}· All content, reviews, and data on this site are hardcoded for demonstration purposes only.
          </p>
        </div>
      </div>

      {/* ── MODAL ── */}
      <AnimatePresence>
        {showModal && (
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
              style={{
                position: "fixed", inset: 0, zIndex: 201,
                display: "flex", alignItems: "center", justifyContent: "center",
                padding: "20px", pointerEvents: "none"
              }}
            >
              <div style={{
                background: "#1a1a1a", borderRadius: 20, padding: "40px 36px",
                maxWidth: 440, width: "100%", pointerEvents: "all",
                position: "relative", boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
                textAlign: "center", border: "1px solid rgba(212,168,67,0.2)",
              }}>
                <button onClick={() => setShowModal(false)} style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", fontSize: "1.4rem", cursor: "pointer", color: "#fff" }}>×</button>
                <div style={{ fontSize: "2rem", marginBottom: 20 }}>📨</div>
                <h3 style={{ color: "#fff", marginBottom: 12 }}>Feature Not Available</h3>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.9rem" }}>This form is for demonstration. To build a real one, contact XANIN XZ!</p>
                <button 
                   onClick={() => setShowModal(false)}
                   style={{ marginTop: 24, padding: "10px 24px", background: "var(--color-accent)", border: "none", borderRadius: 8, color: "#fff", cursor: "pointer" }}
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";

export default function Footer({ text, links = [], social = [], theme }) {
  return (
    <footer
      className="py-12 px-6 text-center"
      style={{ backgroundColor: theme.primaryColor, color: theme.textColor, fontFamily: theme.font }}
    >
      <motion.div
        className="mb-6 space-x-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {links.map((link, i) => (
          <a key={i} href={link.href} className="hover:underline">
            {link.label}
          </a>
        ))}
      </motion.div>

      {social.length > 0 && (
        <motion.div
          className="mb-6 flex justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {social.map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noopener noreferrer">
              <img src={s.icon} alt={s.name} className="w-6 h-6 hover:opacity-80 transition" />
            </a>
          ))}
        </motion.div>
      )}

      <motion.p
        className="text-sm"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        {text}
      </motion.p>
    </footer>
  );
}

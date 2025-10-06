"use client";

import { motion } from "framer-motion";

export default function CTASection({ ctas, theme }) {
  return (
    <section className="py-20 px-6 bg-gray-100 text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-6 max-w-xl mx-auto"
      >
        {ctas.map((cta, i) => (
          <a
            key={i}
            href={cta.href}
            style={{ backgroundColor: theme.primaryColor }}
            className="inline-block px-8 py-4 rounded text-white font-bold text-lg hover:opacity-90 transition"
          >
            {cta.text}
          </a>
        ))}
      </motion.div>
    </section>
  );
}

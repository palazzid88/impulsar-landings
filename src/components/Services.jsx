"use client";

import { motion } from "framer-motion";

export default function Services({ services, theme }) {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <h2
        className="text-3xl md:text-4xl font-bold mb-12 text-center"
        style={{ color: theme.primaryColor, fontFamily: theme.font }}
      >
        Nuestros Servicios
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            className="p-6 rounded shadow-lg bg-white hover:scale-105 transition-transform"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2, duration: 0.6 }}
            style={{ borderTop: `4px solid ${theme.secondaryColor}` }}
          >
            <img src={s.icon} alt={s.title} className="mx-auto mb-4 w-16 h-16" />
            <h3 className="text-2xl font-semibold mb-2">{s.title}</h3>
            <p className="text-gray-600">{s.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

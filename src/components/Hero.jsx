"use client"; // Necesario para Framer Motion

import { motion } from "framer-motion";

export default function Hero({ title, subtitle, ctaPrimary, ctaSecondary, image, theme }) {
  return (
    <section className="relative flex flex-col-reverse md:flex-row items-center justify-between py-20 px-6 bg-white">
      {/* Texto */}
      <div className="md:w-1/2 space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ color: theme.primaryColor, fontFamily: theme.font }}
          className="text-4xl md:text-5xl font-bold"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-700"
        >
          {subtitle}
        </motion.p>
        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <a
            href={ctaPrimary.href}
            style={{ backgroundColor: theme.primaryColor }}
            className="px-6 py-3 rounded text-white font-semibold hover:opacity-90 transition"
          >
            {ctaPrimary.text}
          </a>
          {ctaSecondary && (
            <a
              href={ctaSecondary.href}
              style={{ backgroundColor: theme.secondaryColor }}
              className="px-6 py-3 rounded text-white font-semibold hover:opacity-90 transition"
            >
              {ctaSecondary.text}
            </a>
          )}
        </motion.div>
      </div>

      {/* Imagen */}
      <motion.div
        className="md:w-1/2 mb-10 md:mb-0"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <img src={image} alt={title} className="w-full h-auto rounded-lg shadow-lg" />
      </motion.div>
    </section>
  );
}

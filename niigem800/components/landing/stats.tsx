"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "1,842+", label: "белсенді оқушы" },
  { value: "34", label: "мұғалім" },
  { value: "286", label: "тапсырылған тест" },
  { value: "85%", label: "орташа Mock Exam нәтижесі" },
];

export function Stats() {
  return (
    <section className="border-y border-border bg-muted/60">
      <div className="container grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="text-center"
          >
            <p className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-foreground/60">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

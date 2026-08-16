"use client";

import { motion } from "motion/react";

export default function AnimatedList({ items, className = "" }) {
  return (
    <ul className={className}>
      {items.map((item, index) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          className="flex items-center gap-3 text-sm text-muted"
        >
          <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
          {item}
        </motion.li>
      ))}
    </ul>
  );
}

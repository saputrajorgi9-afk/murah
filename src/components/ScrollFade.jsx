import React from 'react';
import { motion } from 'framer-motion';

export default function ScrollFade({ children, delay = 0, yOffset = 40 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -yOffset }}
      viewport={{ amount: 0.2, once: false }} // once: false bikin animasinya bisa muncul & hilang berulang kali
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
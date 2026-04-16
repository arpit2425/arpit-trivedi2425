"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  gradient?: string;
}

export function SectionHeading({ title, subtitle, gradient }: SectionHeadingProps) {
  function renderTitle() {
    if (!gradient) {
      return title;
    }

    const index = title.toLowerCase().indexOf(gradient.toLowerCase());
    if (index === -1) {
      return title;
    }

    const before = title.slice(0, index);
    const match = title.slice(index, index + gradient.length);
    const after = title.slice(index + gradient.length);

    return (
      <>
        {before}
        <span className="text-gradient">{match}</span>
        {after}
      </>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-12 text-center md:mb-16"
    >
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

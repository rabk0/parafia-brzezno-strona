import { motion } from 'motion/react';

interface H2WithDescriptionProps {
  label: string;
  heading: string;
}

function H2WithDescription({ label, heading }: H2WithDescriptionProps) {
  return (
    <div className="overflow-hidden text-center">
      <motion.span
        className="mb-1 inline-block text-sm font-semibold uppercase tracking-wider text-orange-600 sm:mb-2 sm:text-xl"
        initial={{ x: 200, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ bounce: 0 }}
      >
        {label}
      </motion.span>
      <h2 className="mb-4 text-center text-3xl font-black uppercase tracking-wide sm:mb-8 sm:text-5xl sm:tracking-wider">
        {heading}
      </h2>
    </div>
  );
}

export default H2WithDescription;


import React from 'react';
import { motion } from 'framer-motion';

interface ApertureImageProps {
  src: string;
  alt: string;
  className?: string;
  delay?: number;
}

const ApertureImage: React.FC<ApertureImageProps> = ({ src, alt, className = "", delay = 0 }) => {
  return (
    <div className={`relative overflow-hidden group ${className}`}>
      <motion.div
        initial={{ clipPath: 'circle(0% at 50% 50%)' }}
        whileInView={{ clipPath: 'circle(100% at 50% 50%)' }}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay }}
        viewport={{ once: true }}
        className="w-full h-full"
      >
        <motion.img
          src={src}
          alt={alt}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
        />
      </motion.div>
      <div className="absolute inset-0 bg-black/5 pointer-events-none" />
    </div>
  );
};

export default ApertureImage;

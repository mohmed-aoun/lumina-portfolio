
import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 250 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, .interactive-image')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHoverStart);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHoverStart);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        x,
        y,
        pointerEvents: 'none',
        zIndex: 9999,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      {/* Focus Ring */}
      <motion.div
        animate={{
          scale: isHovering ? 2.5 : 1,
          opacity: isHovering ? 0.8 : 0.4,
          borderWidth: isHovering ? '1px' : '2px',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
        className="w-8 h-8 rounded-full border border-black flex items-center justify-center"
      >
        {/* Crosshair / Dot */}
        <div className={`w-0.5 h-0.5 bg-black rounded-full transition-opacity ${isHovering ? 'opacity-0' : 'opacity-100'}`} />
        
        {/* Focus lines on hover */}
        {isHovering && (
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-full h-[1px] bg-black/10 absolute rotate-0" />
             <div className="w-full h-[1px] bg-black/10 absolute rotate-90" />
           </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default CustomCursor;

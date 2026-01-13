import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use scroll hook to track progress within this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Cinematic transformations based on scroll
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const imageOpacity = useTransform(scrollYProgress, [0.8, 1], [1, 0.5]);
  const imageBlur = useTransform(scrollYProgress, [0.6, 1], ["blur(0px)", "blur(10px)"]);
  
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Asset URL
  const WEBP_URL = "https://zhshfguplxwjxxntkqyq.supabase.co/storage/v1/object/sign/WEB/Animation.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lNmVkNGU1MC03Njk0LTRjNTgtYTg1My1hMDBlYzg3YmQ5MTkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJXRUIvQW5pbWF0aW9uLndlYnAiLCJpYXQiOjE3NjgzMDQzOTcsImV4cCI6MTgzMTM3NjM5N30.YlTMEc4D2V4VWamS1czppFuoDjkSbjO6B0TKtJ366TY";

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center items-center bg-deep-blue">
        
        {/* Animated Background Image */}
        <motion.div 
          style={{ 
            scale: imageScale, 
            opacity: imageOpacity,
            filter: imageBlur,
          }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={WEBP_URL} 
            alt="Gold Blanche Animation" 
            className="w-full h-full object-cover opacity-80"
          />
          {/* Gradient Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-deep-blue/40 via-transparent to-deep-blue/90"></div>
        </motion.div>

        {/* Text Content Overlay */}
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.h2 
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.2em' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-sm md:text-base text-gold-400 font-bold uppercase mb-4"
          >
            Refreshing Wheat Beer
          </motion.h2>

          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-display text-5xl md:text-8xl lg:text-9xl font-bold tracking-wider mb-6 drop-shadow-2xl"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-gold-400 via-gold-500 to-gold-600">GOLD</span>
            {' '}
            <span className="text-white">BLANCHE</span>
          </motion.h1>

          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            transition={{ duration: 1, delay: 1 }}
            className="h-1 bg-gradient-to-r from-gold-400 to-gold-600 mb-8"
          />

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-lg md:text-xl text-neutral-200 mb-10 max-w-xl font-light leading-relaxed drop-shadow-lg"
          >
            Evoking a crisp, thirst-quenching experience with delicate citrus and spice notes. The ultimate white wheat beer for the modern connoisseur.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-col md:flex-row gap-4 w-full justify-center"
          >
            <a 
              href="#product" 
              className="px-8 py-4 bg-gradient-to-r from-gold-400 to-gold-600 text-deep-blue rounded-full font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all w-48 mx-auto md:mx-0 text-center"
            >
              Discover
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-transparent border border-white text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-deep-blue transition-colors w-48 mx-auto md:mx-0 text-center"
            >
              Find a Store
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: textOpacity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold-500 to-transparent"></div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
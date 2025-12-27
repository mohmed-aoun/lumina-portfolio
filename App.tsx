
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Camera, ChevronRight, ArrowRight, Instagram, Twitter, Mail } from 'lucide-react';
import { generatePortfolioImage } from './services/geminiService';
import { IMAGE_PROMPTS } from './constants';
import { AnimationState } from './types';
import CustomCursor from './components/CustomCursor';
import ApertureImage from './components/ApertureImage';

const App: React.FC = () => {
  const [images, setImages] = useState<Record<string, string>>({});
  const [loadState, setLoadState] = useState<AnimationState>(AnimationState.LOADING);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const fetchImagesSequentially = async () => {
      try {
        // To strictly respect rate limits, we process prompts one by one
        // and add a small artificial delay between requests.
        for (const item of IMAGE_PROMPTS) {
          const url = await generatePortfolioImage(item.prompt);
          setImages(prev => ({ ...prev, [item.id]: url }));
          
          // Small gap to prevent bursting the API
          await new Promise(resolve => setTimeout(resolve, 800));
        }
        
        setLoadState(AnimationState.READY);
      } catch (error) {
        console.error("Critical error in sequential image fetch:", error);
        setLoadState(AnimationState.READY);
      }
    };
    
    fetchImagesSequentially();
  }, []);

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  if (loadState === AnimationState.LOADING) {
    return (
      <div className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <Camera className="w-12 h-12 text-[#1D1D1F] stroke-1" />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 bg-black/5 rounded-full blur-xl"
          />
        </motion.div>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-sm font-light tracking-[0.2em] uppercase text-[#86868B]"
        >
          Calibrating Light
        </motion.p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <CustomCursor />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference px-8 py-6 md:px-12 md:py-8 flex justify-between items-center text-white">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg font-medium tracking-tighter"
        >
          LUMINA
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex gap-8 text-[13px] font-light tracking-wide"
        >
          <a href="#work" className="hover:text-gray-300 transition-colors">WORK</a>
          <a href="#series" className="hover:text-gray-300 transition-colors">SERIES</a>
          <a href="#about" className="hover:text-gray-300 transition-colors">JOURNAL</a>
          <a href="#contact" className="hover:text-gray-300 transition-colors">CONTACT</a>
        </motion.div>
        <button className="md:hidden">
          <div className="w-6 h-px bg-white mb-1.5" />
          <div className="w-6 h-px bg-white" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 w-full h-full"
        >
          {images['hero'] && (
            <img 
              src={images['hero']} 
              className="w-full h-full object-cover" 
              alt="Hero Background" 
            />
          )}
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
            className="text-white text-5xl md:text-8xl font-light tracking-tight mb-6 max-w-4xl"
          >
            Capturing Light, <br />Emotion, and Silence.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
            className="text-white/60 text-sm md:text-lg font-light tracking-[0.1em] uppercase"
          >
            A visual journal by a modern photographer.
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll to explore</span>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
             <motion.div 
               animate={{ y: ['-100%', '100%'] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
               className="absolute inset-0 w-full bg-white/60"
             />
          </div>
        </motion.div>
      </section>

      {/* Signature Work Grid */}
      <section id="work" className="py-24 md:py-48 px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="mb-16 md:mb-24"
          >
            <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-[#86868B] mb-4">Selected Works</h2>
            <p className="text-3xl md:text-5xl font-light tracking-tight max-w-2xl leading-tight">
              Moments from nature, people, and stillness.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 px-1">
            {IMAGE_PROMPTS.slice(1, 7).map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden bg-gray-50 interactive-image"
              >
                {images[item.id] && (
                  <img 
                    src={images[item.id]} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0" 
                  />
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-700" />
                <div className="absolute bottom-8 left-8 text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <span className="text-[10px] uppercase tracking-[0.2em] mb-2 block text-white/70">{item.category}</span>
                  <h3 className="text-xl font-light tracking-tight">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Block */}
      <section className="py-24 md:py-48 bg-[#FBFBFB] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              {images['work-1'] && (
                <ApertureImage 
                  src={images['work-1']} 
                  alt="Editorial Shot" 
                  className="aspect-[4/5] max-w-lg mx-auto lg:ml-0 shadow-2xl"
                />
              )}
            </div>
            <div className="order-1 lg:order-2 lg:pl-12">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
              >
                <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-[#86868B] mb-8">Editorial</h2>
                <blockquote className="text-3xl md:text-4xl font-light tracking-tight leading-relaxed mb-8">
                  “Photography is not about the subject. It’s about what remains after the moment is gone.”
                </blockquote>
                <p className="text-[#86868B] text-lg font-light leading-relaxed max-w-md">
                  We look for the light in the shadows, the silence in the noise, and the profound in the ordinary. Every frame is a dialogue with time.
                </p>
                <div className="mt-12">
                  <a href="#" className="inline-flex items-center gap-4 text-sm font-medium group">
                    <span>Read Journal</span>
                    <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Series Section */}
      <section id="series" className="py-24 md:py-48 bg-white">
        <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-[#86868B] mb-4">Series</h2>
            <h3 className="text-3xl md:text-5xl font-light tracking-tight">Curated Stories</h3>
          </div>
          <div className="hidden md:flex gap-4">
             <button className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors">
                <ChevronRight className="w-5 h-5 rotate-180" />
             </button>
             <button className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center hover:bg-black/5 transition-colors">
                <ChevronRight className="w-5 h-5" />
             </button>
          </div>
        </div>
        
        <div className="flex gap-8 overflow-x-auto hide-scrollbar px-6 md:px-12 pb-12 snap-x">
          {['work-2', 'work-4', 'work-5'].map((id, idx) => (
            <div key={id} className="min-w-[85vw] md:min-w-[45vw] lg:min-w-[35vw] snap-start group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden bg-gray-50 mb-6">
                {images[id] && (
                  <img 
                    src={images[id]} 
                    alt="Series" 
                    className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                )}
              </div>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#86868B] mb-2 block">Series 00{idx + 1}</span>
              <h4 className="text-xl font-light tracking-tight mb-2">{IMAGE_PROMPTS.find(p => p.id === id)?.title}</h4>
              <p className="text-sm font-light text-[#86868B] max-w-xs">{IMAGE_PROMPTS.find(p => p.id === id)?.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-48 px-6 md:px-12 bg-[#1D1D1F] text-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative max-w-sm mx-auto lg:mx-0"
            >
              {images['work-6'] && (
                <ApertureImage 
                  src={images['work-6']} 
                  alt="Photographer Portrait" 
                  className="aspect-[3/4] rounded-sm grayscale"
                />
              )}
              <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-white/10 hidden md:block" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-white/40 mb-8">The Artist</h2>
              <p className="text-2xl md:text-4xl font-light tracking-tight leading-relaxed mb-8">
                I’m a photographer focused on light, texture, and quiet moments.
              </p>
              <p className="text-white/60 text-lg font-light leading-relaxed mb-12">
                Inspired by nature, architecture, and human presence, my work seeks the equilibrium between visual structure and emotional vulnerability. Based in Tokyo, working globally.
              </p>
              
              <div className="flex gap-8">
                <div className="flex flex-col">
                  <span className="text-3xl font-light mb-1">12+</span>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">Exhibitions</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-light mb-1">08</span>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">Publications</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-light mb-1">Tokyo</span>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">Studio</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" className="py-24 md:py-64 px-6 md:px-12 bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-medium tracking-[0.3em] uppercase text-[#86868B] mb-12">Next Project</h2>
            <p className="text-4xl md:text-6xl font-light tracking-tight mb-16">
              Interested in working together?
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-6 px-10 py-5 rounded-full border border-black text-black text-sm font-medium tracking-wide group transition-all duration-500 hover:bg-black hover:text-white"
            >
              <span>START A CONVERSATION</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-black/5 bg-white">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex gap-12 text-[10px] tracking-[0.3em] uppercase text-[#86868B]">
             <a href="#" className="hover:text-black transition-colors">Instagram</a>
             <a href="#" className="hover:text-black transition-colors">Twitter</a>
             <a href="#" className="hover:text-black transition-colors">Behance</a>
          </div>
          
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#86868B] text-center md:text-right">
             &copy; 2024 LUMINA COLLECTIVE. ALL RIGHTS RESERVED.
          </div>
          
          <div className="flex gap-8">
            <Mail className="w-5 h-5 text-[#86868B] hover:text-black cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 text-[#86868B] hover:text-black cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 text-[#86868B] hover:text-black cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

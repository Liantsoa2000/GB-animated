import React from 'react';
import { motion } from 'framer-motion';
import { Citrus, Wheat, Droplets } from 'lucide-react';

const notes = [
  {
    icon: <Citrus className="w-8 h-8" />,
    title: "Aroma",
    desc: "Vibrant notes of Curaçao orange peel and coriander, delivering a bright, inviting bouquet."
  },
  {
    icon: <Droplets className="w-8 h-8" />,
    title: "Taste",
    desc: "Soft and creamy mouthfeel with a moderate bitterness that finishes crisp and dry."
  },
  {
    icon: <Wheat className="w-8 h-8" />,
    title: "Finish",
    desc: "A lingering freshness of wheat and subtle spice, perfectly thirst-quenching."
  }
];

const TastingNotes: React.FC = () => {
  return (
    <section id="notes" className="py-24 bg-deep-blue text-white relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.2em] text-gold-500 uppercase mb-4"
          >
            Sensory Experience
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl"
          >
            Tasting Notes
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {notes.map((note, index) => (
            <motion.div 
              key={note.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-midnight/50 p-10 border border-white/5 rounded-2xl hover:border-gold-500/30 transition-colors duration-500 group"
            >
              <div className="mb-6 text-gold-400 group-hover:text-gold-300 transition-colors duration-300">
                {note.icon}
              </div>
              <h4 className="font-display text-2xl mb-4 text-white">{note.title}</h4>
              <p className="text-slate-300 leading-relaxed font-light">
                {note.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TastingNotes;
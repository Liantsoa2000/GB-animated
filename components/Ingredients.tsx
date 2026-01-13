import React from 'react';
import { motion } from 'framer-motion';

const Ingredients: React.FC = () => {
  const items = [
    { name: "Malted Wheat", origin: "Bavaria" },
    { name: "Barley Malt", origin: "Belgium" },
    { name: "Coriander Seeds", origin: "Morocco" },
    { name: "Orange Peel", origin: "Spain" },
    { name: "Noble Hops", origin: "Hallertau" },
    { name: "Pure Water", origin: "Local Spring" },
  ];

  return (
    <section id="ingredients" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16">
          
          <div className="w-full md:w-1/2">
             <motion.h2 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="font-display text-4xl md:text-5xl mb-8 leading-tight text-deep-blue"
             >
               Pure Ingredients.<br/>
               Uncompromised Quality.
             </motion.h2>
             <motion.p
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="text-slate-600 font-light text-lg mb-8 max-w-md"
             >
               We source only the finest botanicals and grains from sustainable farms across Europe. No artificial flavors, no preservatives. Just nature's finest.
             </motion.p>
             
             <motion.button 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               className="text-deep-blue border-b border-deep-blue pb-1 text-sm tracking-widest uppercase hover:text-gold-600 hover:border-gold-600 transition-colors"
             >
               Learn about our sourcing
             </motion.button>
          </div>

          <div className="w-full md:w-1/2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-4">
              {items.map((item, index) => (
                <motion.div 
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col border-b border-gray-100 pb-4"
                >
                  <span className="text-lg font-medium text-deep-blue">{item.name}</span>
                  <span className="text-xs uppercase tracking-widest text-gold-600 mt-1">{item.origin}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Ingredients;
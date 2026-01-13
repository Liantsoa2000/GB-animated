import React from 'react';
import { motion } from 'framer-motion';

const ProductDetails: React.FC = () => {
  return (
    <section id="product" className="py-24 bg-white relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 md:order-1 relative">
             <div className="aspect-[4/5] w-full bg-slate-50 rounded-lg overflow-hidden relative group border border-slate-100 flex items-center justify-center">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/20 blur-[50px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-deep-blue/5 blur-[60px] rounded-full"></div>
                
                {/* Product Image */}
                <motion.img 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  src="https://zhshfguplxwjxxntkqyq.supabase.co/storage/v1/object/sign/WEB/Gold%20blanche%20product.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9lNmVkNGU1MC03Njk0LTRjNTgtYTg1My1hMDBlYzg3YmQ5MTkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJXRUIvR29sZCBibGFuY2hlIHByb2R1Y3QucG5nIiwiaWF0IjoxNzY4MzA5NjcyLCJleHAiOjE3OTk4NDU2NzJ9.6SzJWlNnSj2CcpULGHUdpEXtdNO8WIhhjwcfBq6IbRw"
                  alt="Gold Blanche Premium Wheat Beer Can"
                  className="relative z-10 w-full h-full object-contain p-8 drop-shadow-xl"
                />
             </div>
          </div>

          <div className="order-1 md:order-2 space-y-8">
            <motion.h2 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-5xl text-deep-blue mb-2"
            >
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-gold-600">Golden</span> Standard
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 leading-loose text-lg font-light"
            >
              Gold Blanche is brewed for those who appreciate the subtle complexities of life. 
              Our master brewers have perfected the balance of high-quality wheat and malted barley, 
              infused with a secret blend of spices and citrus zest.
            </motion.p>
            
            <div className="grid grid-cols-2 gap-8 pt-6">
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.3 }}
                 className="border-l-2 border-gold-500/30 pl-6"
               >
                 <h4 className="text-2xl font-display text-deep-blue mb-1">4.8%</h4>
                 <p className="text-xs tracking-widest text-slate-500 uppercase">Alcohol by Vol</p>
               </motion.div>
               
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.4 }}
                 className="border-l-2 border-gold-500/30 pl-6"
               >
                 <h4 className="text-2xl font-display text-deep-blue mb-1">12 IBU</h4>
                 <p className="text-xs tracking-widest text-slate-500 uppercase">Bitterness</p>
               </motion.div>
               
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.5 }}
                 className="border-l-2 border-gold-500/30 pl-6"
               >
                 <h4 className="text-2xl font-display text-deep-blue mb-1">330ml</h4>
                 <p className="text-xs tracking-widest text-slate-500 uppercase">Can Size</p>
               </motion.div>
               
               <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.6 }}
                 className="border-l-2 border-gold-500/30 pl-6"
               >
                 <h4 className="text-2xl font-display text-deep-blue mb-1">4-6°C</h4>
                 <p className="text-xs tracking-widest text-slate-500 uppercase">Serving Temp</p>
               </motion.div>
            </div>
            
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="pt-8"
            >
                 <button className="px-10 py-4 bg-deep-blue text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-gold-500 hover:text-white transition-colors">
                    View Full Specs
                 </button>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
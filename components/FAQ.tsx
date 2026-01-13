import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../types';

const questions: FaqItem[] = [
  { question: "Is Gold Blanche gluten-free?", answer: "Gold Blanche is a wheat beer and therefore contains gluten. It is not suitable for those with celiac disease." },
  { question: "Where is it brewed?", answer: "We brew in small batches at our facility in the heart of Belgium, adhering to centuries-old traditions." },
  { question: "What is the shelf life?", answer: "For the freshest taste, we recommend consuming within 6 months of the canning date printed on the bottom." },
  { question: "Do you ship internationally?", answer: "Currently, we ship to select countries within the EU and North America. Check our shipping page for details." }
];

const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="font-display text-3xl md:text-4xl mb-12 text-center text-deep-blue">FAQ</h2>
        
        <div className="space-y-4">
          {questions.map((item, index) => (
            <div key={index} className="border-b border-gray-100 pb-4">
              <button 
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex justify-between items-center py-4 text-left hover:text-gold-600 transition-colors group"
              >
                <span className="text-lg font-light text-deep-blue group-hover:text-gold-600 transition-colors">{item.question}</span>
                {activeIndex === index ? <Minus className="w-4 h-4 text-gold-500" /> : <Plus className="w-4 h-4 text-gray-400 group-hover:text-gold-500" />}
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-slate-500 pb-6 font-light leading-relaxed">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
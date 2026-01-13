import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  { id: 1, name: "Alexander V.", rating: 5, text: "The perfect summer ale. Incredibly crisp with just the right amount of citrus. It's my go-to for dinner parties.", role: "Sommelier" },
  { id: 2, name: "Sarah J.", rating: 5, text: "Finally, a wheat beer that doesn't feel heavy. Gold Blanche has this elegant finish that keeps you coming back.", role: "Verified Buyer" },
  { id: 3, name: "Marcus T.", rating: 5, text: "Design is beautiful, taste is even better. The spice notes are subtle but distinct. Highly recommended.", role: "Craft Beer Enthusiast" }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl mb-4 text-deep-blue">Connoisseurs Choice</h2>
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="fill-gold-500 text-gold-500 w-5 h-5" />)}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-slate-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg hover:shadow-gold-500/5 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                 {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="fill-gold-500 text-gold-500 w-3 h-3" />
                 ))}
              </div>
              <p className="text-slate-600 font-light italic mb-6 leading-relaxed">"{review.text}"</p>
              <div>
                <p className="text-deep-blue font-medium">{review.name}</p>
                <p className="text-gold-600 text-xs uppercase tracking-widest mt-1">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
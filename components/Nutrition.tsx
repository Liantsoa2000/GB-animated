import React from 'react';

const Nutrition: React.FC = () => {
  return (
    <section id="nutrition" className="py-20 bg-deep-blue border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                <h2 className="font-display text-3xl md:text-4xl text-white">Nutritional Info</h2>
                <p className="text-slate-400 text-sm mt-2 md:mt-0">Per 100ml Serving</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-midnight p-6 rounded-lg text-center border border-white/5 hover:border-gold-500/30 transition-colors">
                    <span className="block text-2xl font-bold text-white mb-1">42</span>
                    <span className="text-xs text-gold-500 uppercase tracking-widest">Kcal</span>
                </div>
                <div className="bg-midnight p-6 rounded-lg text-center border border-white/5 hover:border-gold-500/30 transition-colors">
                    <span className="block text-2xl font-bold text-white mb-1">3.2g</span>
                    <span className="text-xs text-gold-500 uppercase tracking-widest">Carbs</span>
                </div>
                <div className="bg-midnight p-6 rounded-lg text-center border border-white/5 hover:border-gold-500/30 transition-colors">
                    <span className="block text-2xl font-bold text-white mb-1">0.4g</span>
                    <span className="text-xs text-gold-500 uppercase tracking-widest">Protein</span>
                </div>
                <div className="bg-midnight p-6 rounded-lg text-center border border-white/5 hover:border-gold-500/30 transition-colors">
                    <span className="block text-2xl font-bold text-white mb-1">0g</span>
                    <span className="text-xs text-gold-500 uppercase tracking-widest">Fat</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Nutrition;
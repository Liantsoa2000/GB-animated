import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-deep-blue text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-4xl md:text-6xl mb-6">Get in Touch</h2>
            <p className="text-slate-300 mb-8 max-w-md font-light">
              Interested in stocking Gold Blanche or have a question about our brewing process? 
              We'd love to hear from you.
            </p>
            
            <div className="space-y-4 text-sm tracking-wide uppercase font-medium text-gold-400">
              <p>hello@goldblanche.com</p>
              <p>+32 (0) 2 555 0199</p>
              <p>Brussels, Belgium</p>
            </div>
          </div>

          <form className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest mb-2 text-slate-400">Name</label>
              <input type="text" className="w-full bg-midnight border-0 border-b border-slate-700 p-4 focus:ring-0 focus:border-gold-500 transition-colors outline-none text-white placeholder-slate-600" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest mb-2 text-slate-400">Email</label>
              <input type="email" className="w-full bg-midnight border-0 border-b border-slate-700 p-4 focus:ring-0 focus:border-gold-500 transition-colors outline-none text-white placeholder-slate-600" placeholder="email@example.com" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest mb-2 text-slate-400">Message</label>
              <textarea rows={4} className="w-full bg-midnight border-0 border-b border-slate-700 p-4 focus:ring-0 focus:border-gold-500 transition-colors outline-none text-white placeholder-slate-600" placeholder="How can we help?"></textarea>
            </div>
            <button className="px-10 py-4 bg-gradient-to-r from-gold-400 to-gold-600 text-deep-blue font-bold uppercase tracking-widest text-xs rounded-full hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all w-full md:w-auto">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
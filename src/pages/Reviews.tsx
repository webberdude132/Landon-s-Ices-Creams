import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Heart, MessageSquare } from 'lucide-react';
import { REVIEWS } from '../data/content';

export default function Reviews() {
  return (
    <div className="pt-32 pb-20 px-6 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto space-y-16">
        <header className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">From the Community</span>
          <h1 className="text-6xl font-serif">Stories in Every Scoop</h1>
          <p className="text-lg text-chocolate/70 italic">
            Don't just take our word for it. Here is what our Southern Maryland family has to say.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {REVIEWS.map((review, i) => (
             <motion.div
               key={review.id}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-10 rounded-[3rem] shadow-sm border border-vanilla flex flex-col relative group"
             >
                <div className="absolute top-8 right-8 text-vanilla group-hover:text-caramel transition-colors opacity-30">
                  <Quote size={40} fill="currentColor" />
                </div>
                <div className="flex gap-1 mb-6">
                   {[1,2,3,4,5].map(s => <Star key={s} size={16} className="text-gold fill-gold" />)}
                </div>
                <p className="text-chocolate/80 text-lg leading-relaxed italic mb-8 flex-grow">
                   "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-caramel font-bold italic">
                      {review.name[0]}
                   </div>
                   <div>
                      <h4 className="font-bold text-chocolate uppercase tracking-widest text-xs">{review.name}</h4>
                      <p className="text-chocolate/40 text-[10px] uppercase font-bold">{review.date}</p>
                   </div>
                </div>
             </motion.div>
           ))}
           {/* More review simulated cards */}
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-vanilla p-10 rounded-[3rem] border-2 border-dashed border-caramel/20 flex flex-col justify-center items-center text-center space-y-6"
           >
              <Heart className="text-strawberry" size={48} />
              <h3 className="text-2xl font-serif">A Lifelong Customer</h3>
              <p className="text-chocolate/60 italic text-sm">"Landon’s has gained a lifelong customer. The quality is unmatched and the staff is wonderful."</p>
              <span className="text-chocolate font-bold text-xs uppercase tracking-widest">— Tiffani G.</span>
           </motion.div>
        </div>

        {/* Professional Response Note */}
        <div className="max-w-3xl mx-auto bg-white p-12 rounded-[4rem] border border-vanilla shadow-lg">
           <div className="flex items-start gap-8">
              <div className="hidden sm:flex w-20 h-20 rounded-full bg-caramel/10 items-center justify-center text-caramel shrink-0">
                 <MessageSquare size={32} />
              </div>
              <div className="space-y-4">
                 <h3 className="text-2xl font-serif">Commitment to Excellence</h3>
                 <p className="text-chocolate/70 leading-relaxed italic">
                   We take every piece of feedback seriously. Our mission is to provide the best possible experience for our community. If something isn't right, we want to hear about it and make it right.
                 </p>
                 <button className="text-chocolate font-bold border-b border-chocolate text-sm hover:text-caramel hover:border-caramel transition-colors">
                   Share Your Experience
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

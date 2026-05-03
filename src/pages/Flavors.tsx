import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Leaf, Droplet, Info } from 'lucide-react';
import { FLAVORS, Flavor } from '../data/content';
import { cn } from '../lib/utils';

const CATEGORIES: Flavor['category'][] = ['Classic', 'Seasonal', 'Non-Dairy', 'Water Ice'];

export default function Flavors() {
  const [activeCategory, setActiveCategory] = useState<Flavor['category'] | 'All'>('All');

  const filteredFlavors = activeCategory === 'All'
    ? FLAVORS
    : FLAVORS.filter(f => f.category === activeCategory);

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto space-y-16">
        <header className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">Small Batch Creations</span>
          <h1 className="text-6xl md:text-7xl font-serif">A Flavor for <br /> Every Story</h1>
          <p className="text-lg text-chocolate/70 italic">
            At Landon’s, we rotate our flavors based on seasonality and inspiration.
            Every scoop is homemade right here in La Plata.
          </p>
        </header>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => setActiveCategory('All')}
            className={cn(
              "px-8 py-3 rounded-full text-sm font-bold transition-all uppercase tracking-widest",
              activeCategory === 'All' ? "bg-chocolate text-white" : "bg-white text-chocolate hover:bg-vanilla"
            )}
          >
            All Scoops
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-8 py-3 rounded-full text-sm font-bold transition-all uppercase tracking-widest flex items-center gap-2",
                activeCategory === cat ? "bg-chocolate text-white" : "bg-white text-chocolate hover:bg-vanilla"
              )}
            >
              {cat === 'Non-Dairy' && <Leaf size={14} />}
              {cat === 'Water Ice' && <Droplet size={14} />}
              {cat}
            </button>
          ))}
        </div>

        {/* Flavors Grid */}
        <motion.div
           layout
           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredFlavors.map((flavor) => (
              <motion.div
                key={flavor.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-vanilla/50 flex flex-col"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={flavor.image}
                    alt={flavor.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {flavor.isFavorite && (
                    <div className="absolute top-4 right-4 bg-gold text-chocolate px-3 py-1 rounded-full flex items-center gap-1 text-[10px] uppercase font-black shadow-lg">
                      <Star size={10} className="fill-chocolate" /> Fan Favorite
                    </div>
                  )}
                  <div className="absolute top-4 left-4 flex gap-2">
                     {flavor.category === 'Non-Dairy' && (
                       <div className="bg-green-100 text-green-800 p-1.5 rounded-full" title="Non-Dairy">
                         <Leaf size={14} />
                       </div>
                     )}
                     {flavor.category === 'Water Ice' && (
                       <div className="bg-blue-100 text-blue-800 p-1.5 rounded-full" title="Water Ice">
                         <Droplet size={14} />
                       </div>
                     )}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                   <span className="text-[10px] uppercase tracking-widest font-bold text-chocolate/40 mb-2">{flavor.category}</span>
                   <h3 className="text-2xl font-serif mb-4 leading-tight group-hover:text-caramel transition-colors">{flavor.name}</h3>
                   <p className="text-chocolate/60 text-sm italic flex-grow leading-relaxed">
                     "{flavor.description}"
                   </p>
                   <button className="mt-8 pt-4 border-t border-vanilla text-chocolate/80 text-xs font-bold flex items-center gap-2 hover:text-caramel transition-colors group/btn">
                      <Info size={14} /> Allergen Info
                   </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Disclaimer */}
        <div className="text-center bg-vanilla p-10 rounded-[3rem] border-2 border-dashed border-caramel/20">
           <h4 className="font-serif text-2xl mb-4 italic">Rotating Sweetness</h4>
           <p className="text-chocolate/70 max-w-2xl mx-auto italic">
             Our flavor list changes weekly based on fresh ingredient availability.
             Some flavors shown may not be currently in the dipping cabinet.
             Follow us on social media for daily flavor updates!
           </p>
        </div>
      </div>
    </div>
  );
}

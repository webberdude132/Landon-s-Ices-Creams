import React from 'react';
import { motion } from 'motion/react';

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=800',
  'https://images.unsplash.com/photo-1563805042-7684c849a135?q=80&w=800',
  'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=800',
  'https://images.unsplash.com/photo-1551106652-a5b1853f021e?q=80&w=800',
  'https://images.unsplash.com/photo-1557142046-c704a3adf364?q=80&w=800',
  'https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?q=80&w=800',
  'https://images.unsplash.com/photo-1590189182193-1fd44f2b4048?q=80&w=800',
  'https://images.unsplash.com/photo-1572314493208-49033629e469?q=80&w=800',
  'https://images.unsplash.com/photo-1579954115545-a95591f28be0?q=80&w=800',
  'https://images.unsplash.com/photo-1505394033323-4246bd44d4d5?q=80&w=800',
  'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800',
  'https://images.unsplash.com/photo-1453831362806-3d5577f014a4?q=80&w=800',
];

export default function Gallery() {
  return (
    <div className="pt-32 pb-20 px-6 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto space-y-16">
        <header className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">The Visual Experience</span>
          <h1 className="text-6xl font-serif">Captured Moments</h1>
          <p className="text-lg text-chocolate/70 italic">
            A glimpse into our shop, our process, and the smiles that power our passion.
          </p>
        </header>

        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i % 4 * 0.1 }}
              className="relative group rounded-3xl overflow-hidden shadow-sm cursor-pointer hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={img}
                alt={`Landon's Gallery ${i}`}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-chocolate/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <span className="text-white text-xs font-bold tracking-widest uppercase border border-white/40 px-6 py-2 rounded-full backdrop-blur-sm">
                    View Close-up
                 </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-vanilla p-16 rounded-[4rem] text-center space-y-8">
           <h3 className="text-3xl font-serif">Share your Scoops</h3>
           <p className="text-chocolate/60 max-w-xl mx-auto italic">
             Follow us on Instagram <span className="font-bold text-chocolate underline">@landonsicecream</span> and tag your photos with #LandonsLove for a chance to be featured!
           </p>
           <div className="flex justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-caramel shadow-sm">
                 <span className="font-bold">IG</span>
              </div>
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-caramel shadow-sm">
                 <span className="font-bold">FB</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

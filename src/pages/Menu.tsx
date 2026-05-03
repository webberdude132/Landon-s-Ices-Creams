import React from 'react';
import { motion } from 'motion/react';
import { CupSoda, Coffee, Info, UtensilsCrossed } from 'lucide-react';
import { STORE_INFO } from '../data/content';

export default function Menu() {
  const MENU_SECTIONS = [
    {
      title: 'Scoops & Cones',
      items: [
        { name: 'Single Scoop', price: '$4.75', desc: 'A generous scoop of your favorite flavor.' },
        { name: 'Double Scoop', price: '$7.50', desc: 'Two scoops, better together.' },
        { name: 'Triple Scoop', price: '$9.25', desc: 'The ultimate indulgence.' },
        { name: 'Kiddie Scoop', price: '$3.50', desc: 'Perfect for our smallest fans.' },
        { name: 'Waffle Cone Upgrade', price: '+$1.50', desc: 'Handcrafted, crunchy goodness.' }
      ]
    },
    {
      title: 'Sundaes & Floats',
      items: [
        { name: 'Landon’s Classic Sundae', price: '$8.50', desc: 'Two scoops, hot fudge, whipped cream, and a cherry.' },
        { name: 'Root Beer Float', price: '$7.25', desc: 'Classic root beer poured over vanilla bean ice cream.' },
        { name: 'Brownie Bliss', price: '$9.75', desc: 'Warm fudge brownie topped with your choice of scoop.' }
      ]
    },
    {
      title: 'Milkshakes & Drinks',
      items: [
        { name: 'Signature Milkshake', price: '$8.25', desc: 'Hand-spun with any flavor in our cabinet.' },
        { name: 'Malted Shake', price: '$8.75', desc: 'Old-fashioned malted goodness.' },
        { name: 'Bottled Water', price: '$2.00', desc: 'Stay hydrated.' }
      ]
    },
    {
      title: 'Take Home',
      items: [
        { name: 'Hand-Packed Pint', price: '$10.50', desc: 'Freshly packed for your freezer.' },
        { name: 'Hand-Packed Quart', price: '$18.00', desc: 'Double the happiness.' }
      ]
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto space-y-16">
        <header className="text-center space-y-4">
          <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">The Full Collection</span>
          <h1 className="text-6xl font-serif">Menu & Specialties</h1>
          <div className="flex items-center justify-center gap-2 text-chocolate/50 italic py-4">
             <Info size={16} /> Prices and availability may vary by location and season.
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {MENU_SECTIONS.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4">
                 <h2 className="text-3xl font-serif whitespace-nowrap">{section.title}</h2>
                 <div className="h-px bg-vanilla flex-grow" />
              </div>
              <div className="space-y-8">
                {section.items.map((item) => (
                  <div key={item.name} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                       <h3 className="text-xl font-medium group-hover:text-caramel transition-colors">{item.name}</h3>
                       <span className="font-serif text-lg text-caramel">{item.price}</span>
                    </div>
                    <p className="text-chocolate/60 text-sm italic font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-chocolate text-white rounded-[3rem] p-12 text-center space-y-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10 rotate-12">
             <UtensilsCrossed size={120} />
           </div>
           <h3 className="text-3xl font-serif">Ready for a Treat?</h3>
           <p className="text-white/70 max-w-xl mx-auto italic">
             Skip the line and order your favorites for pickup. We’ll have it ready and waiting for you.
           </p>
           <a
             href={STORE_INFO.orderUrl}
             target="_blank"
             rel="noopener noreferrer"
             className="inline-block bg-caramel text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-chocolate transition-all mt-4 shadow-xl"
           >
             Order Online Now
           </a>
        </div>
      </div>
    </div>
  );
}

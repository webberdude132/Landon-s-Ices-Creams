import React from 'react';
import { motion } from 'motion/react';
import { Heart, ShieldCheck, Users, Sparkles } from 'lucide-react';

export default function Story() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
             src="https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=2000&auto=format&fit=crop"
             alt="Landon's Story"
             className="w-full h-full object-cover brightness-50"
             referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-chocolate/30" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
           <span className="uppercase tracking-[0.4em] text-xs font-bold mb-4 block text-vanilla">Established 2019</span>
           <h1 className="text-6xl md:text-8xl font-serif">Birthed from Love</h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-6 bg-cream">
         <div className="max-w-4xl mx-auto space-y-20">
            <div className="space-y-8">
               <h2 className="text-4xl md:text-5xl font-serif">The Pursuit of a <span className="italic text-caramel">Safe Scoop</span></h2>
               <div className="space-y-6 text-lg text-chocolate/80 leading-relaxed font-light first-letter:text-7xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                 <p>
                   Landon’s Ices and Creams was birthed from the lack of safe and clean ice cream shops that our son, Landon, could enjoy without becoming ill.
                   When we visited national chain ice cream shops, Landon’s allergy to peanuts was often triggered from cross-contamination.
                 </p>
                 <p>
                   We noticed how national shops often lacked the quality and freshness we valued, yet their prices didn't match the experience.
                   This led us to start crafting high-quality ice creams at home, allowing us to know exactly what we were serving our children.
                 </p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <img
                 src="https://images.unsplash.com/photo-1590189182193-1fd44f2b4048?q=80&w=1000&auto=format&fit=crop"
                 alt="Homemade process"
                 className="rounded-3xl shadow-xl"
                 referrerPolicy="no-referrer"
               />
               <div className="space-y-6 flex flex-col justify-center">
                  <h3 className="text-3xl font-serif italic">From Our Kitchen to Yours</h3>
                  <p className="text-chocolate/70">
                    Our friends and family loved our creations so much they encouraged us to share them with the world.
                    We started wholesaling in Prince George’s County to build confidence, and in March 2019, we signed our lease in La Plata.
                  </p>
                  <p className="text-chocolate/70">
                    On October 5, 2019, we made our first sale. Today, we take immense pride in creating the finest homemade ice cream in SoMD, made right on the premises.
                  </p>
                  <div className="pt-6">
                     <p className="font-serif text-2xl">— Kaitlyn & The Landon's Family</p>
                  </div>
               </div>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
               {[
                 {
                   icon: <ShieldCheck className="text-caramel" size={32} />,
                   title: "Safety First",
                   text: "Strict allergy protocols and clean processes so everyone can enjoy a scoop with peace of mind."
                 },
                 {
                   icon: <Sparkles className="text-caramel" size={32} />,
                   title: "Small Batches",
                   text: "Made on premises daily. Never mass-produced, always handcrafted with care."
                 },
                 {
                   icon: <Users className="text-caramel" size={32} />,
                   title: "Local Heart",
                   text: "We aren't just a business; we're part of the Southern Maryland community fabric."
                 }
               ].map((v, i) => (
                 <div key={i} className="p-8 bg-white rounded-3xl border border-vanilla shadow-sm hover:shadow-lg transition-shadow">
                    <div className="mb-4">{v.icon}</div>
                    <h4 className="font-serif text-xl mb-2">{v.title}</h4>
                    <p className="text-sm text-chocolate/60 leading-relaxed italic">{v.text}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Community Section */}
      <section className="py-24 px-6 bg-chocolate text-white">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
               <h2 className="text-5xl md:text-7xl font-serif leading-tight">More Than Just <br /> <span className="text-caramel italic">Ice Cream</span></h2>
               <p className="text-xl text-white/70 italic font-light leading-relaxed">
                 We believe in the power of a shared scoop. Whether it's a first date, a celebratory sundae after a game, or a simple midweek treat, we are honored to be part of your Southern Maryland memories.
               </p>
               <div className="flex gap-12 pt-8">
                  <div>
                    <p className="text-5xl font-serif text-caramel">10k+</p>
                    <p className="text-[10px] uppercase tracking-widest mt-2 opacity-50">Scoops Served Monthly</p>
                  </div>
                  <div>
                    <p className="text-5xl font-serif text-caramel">40+</p>
                    <p className="text-[10px] uppercase tracking-widest mt-2 opacity-50">Local Flavors</p>
                  </div>
                  <div>
                    <p className="text-5xl font-serif text-caramel">1</p>
                    <p className="text-[10px] uppercase tracking-widest mt-2 opacity-50">Hometown Family</p>
                  </div>
               </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?q=80&w=600&fit=crop" alt="Community" className="rounded-2xl aspect-square object-cover mt-8" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1549419165-2bc8527a421b?q=80&w=600&fit=crop" alt="Staff" className="rounded-2xl aspect-square object-cover" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&fit=crop" alt="Kids" className="rounded-2xl aspect-square object-cover mt-8" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1590189182193-1fd44f2b4048?q=80&w=600&fit=crop" alt="Ice cream" className="rounded-2xl aspect-square object-cover" referrerPolicy="no-referrer" />
            </div>
         </div>
      </section>
    </div>
  );
}

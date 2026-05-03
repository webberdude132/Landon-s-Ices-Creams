import React from 'react';
import { motion } from 'motion/react';
import { PartyPopper, Calendar, MapPin, Truck, Cake, Star } from 'lucide-react';

export default function Catering() {
  return (
    <div className="pt-20 bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-vanilla py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
               <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">Unforgettable Celebrations</span>
               <h1 className="text-6xl md:text-8xl font-serif leading-tight">Bring the <span className="italic text-caramel">Sweetness</span> to Your Event</h1>
               <p className="text-xl text-chocolate/70 font-light leading-relaxed italic">
                 From corporate socials to birthday bashes, Landon’s brings the premium homemade experience to you. We handle the scooping, you handle the celebrating.
               </p>
               <button className="bg-chocolate text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-caramel transition-all">
                 Inquire About Catering
               </button>
            </div>
            <div className="relative">
               <img
                 src="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?q=80&w=1000&auto=format&fit=crop"
                 alt="Catering Event"
                 className="rounded-[3rem] shadow-2xl relative z-10"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-caramel rounded-[3rem] -z-0 opacity-20 rotate-12" />
            </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-32 px-6">
         <div className="max-w-7xl mx-auto space-y-20">
            <div className="text-center space-y-4">
               <h2 className="text-5xl font-serif">Event Packages</h2>
               <p className="text-chocolate/60 italic">We offer options for groups of all sizes.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 {
                   name: 'The Social Scoop',
                   icon: <PartyPopper className="text-chocolate" size={32} />,
                   price: 'Starting at $250',
                   desc: 'Perfect for small office parties or family gatherings.',
                   features: ['Choice of 3 Flavors', 'Self-Serve Prep', 'Biodegradable Cups & Spoons', 'Up to 30 Guests']
                 },
                 {
                   name: 'Full Service Parlor',
                   icon: <Calendar className="text-chocolate" size={32} />,
                   price: 'Starting at $600',
                   desc: 'Bringing the complete shop experience to your venue.',
                   features: ['5 Signature Flavors', 'Professional Scoopers', 'Full Toppings Bar', 'Up to 100 Guests', 'Waffle Cone Add-ons']
                 },
                 {
                   name: 'Community Block Party',
                   icon: <Truck className="text-chocolate" size={32} />,
                   price: 'Call for Quote',
                   desc: 'Custom solutions for festivals, schools, and large events.',
                   features: ['Unlimited Variety', 'Custom Event Branding', 'Mobile Serving Stations', 'Themed Specialty Sundaes']
                 }
               ].map((pkg, i) => (
                 <motion.div
                   key={pkg.name}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1 }}
                   className="bg-white p-12 rounded-[3rem] shadow-sm border border-vanilla flex flex-col hover:shadow-xl transition-shadow"
                 >
                    <div className="mb-6 p-4 bg-cream rounded-2xl w-fit">{pkg.icon}</div>
                    <div className="mb-8">
                       <h3 className="text-2xl font-serif mb-2">{pkg.name}</h3>
                       <p className="text-caramel font-bold text-lg">{pkg.price}</p>
                    </div>
                    <p className="text-chocolate/70 text-sm mb-8 italic">{pkg.desc}</p>
                    <ul className="space-y-4 flex-grow mb-12">
                       {pkg.features.map(f => (
                         <li key={f} className="flex items-center gap-3 text-sm font-medium text-chocolate/80 italic">
                            <Star size={12} className="text-gold fill-gold" /> {f}
                         </li>
                       ))}
                    </ul>
                    <button className="w-full py-4 border-2 border-chocolate rounded-full font-bold hover:bg-chocolate hover:text-white transition-all uppercase tracking-[0.2em] text-xs">
                       Select Package
                    </button>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Inquiry Form Teaser */}
      <section className="pb-32 px-6">
         <div className="max-w-4xl mx-auto bg-chocolate text-white rounded-[3rem] p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 p-12 opacity-5 scale-150">
               <Cake size={200} />
            </div>
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
               <div className="space-y-6">
                  <h2 className="text-4xl md:text-5xl font-serif">Plan Your Sweet Moment</h2>
                  <p className="text-white/70 italic">Tell us a bit about your event and our catering coordinator will be in touch within 24 hours.</p>
                  <div className="space-y-4">
                     <div className="flex items-center gap-4 text-white/80">
                        <MapPin size={18} className="text-caramel" /> <span>Southern Maryland Region</span>
                     </div>
                     <div className="flex items-center gap-4 text-white/80">
                        <Truck size={18} className="text-caramel" /> <span>Full Delivery & Setup Available</span>
                     </div>
                  </div>
               </div>
               <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     <input type="text" placeholder="Name" className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 px-6 text-sm outline-none focus:border-caramel" />
                     <input type="email" placeholder="Email" className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 px-6 text-sm outline-none focus:border-caramel" />
                  </div>
                  <input type="text" placeholder="Event Date" className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 px-6 text-sm outline-none focus:border-caramel" />
                  <textarea placeholder="Tell us more..." rows={3} className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 px-6 text-sm outline-none focus:border-caramel" />
                  <button className="w-full bg-caramel text-white py-4 rounded-full font-bold hover:bg-white hover:text-chocolate transition-all uppercase tracking-widest text-xs">
                     Submit Inquiry
                  </button>
               </form>
            </div>
         </div>
      </section>
    </div>
  );
}

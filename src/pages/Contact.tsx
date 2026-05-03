import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { STORE_INFO } from '../data/content';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 px-6 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto space-y-20">
        <header className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">Say Hello</span>
          <h1 className="text-6xl font-serif">Contact Us</h1>
          <p className="text-lg text-chocolate/70 italic leading-relaxed">
            Stop by for your next favorite flavor or reach out with questions. We'd love to hear from you.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
           {/* Info Columns */}
           <div className="space-y-12">
              <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-vanilla space-y-12">
                 <div className="flex gap-6">
                    <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-caramel shrink-0">
                       <MapPin size={24} />
                    </div>
                    <div className="space-y-2">
                       <h3 className="font-serif text-2xl">Visit the Shop</h3>
                       <p className="text-chocolate/70 leading-relaxed italic">
                         {STORE_INFO.address}<br />
                         La Plata, Maryland 20646
                       </p>
                    </div>
                 </div>

                 <div className="flex gap-6">
                    <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-caramel shrink-0">
                       <Clock size={24} />
                    </div>
                    <div className="space-y-2">
                       <h3 className="font-serif text-2xl">Shop Hours</h3>
                       <div className="text-chocolate/70 italic space-y-1">
                         {STORE_INFO.hours.map((h) => (
                           <p key={h.day}>{h.day}: <span className="font-bold text-chocolate">{h.time}</span></p>
                         ))}
                       </div>
                    </div>
                 </div>

                 <div className="flex gap-6">
                    <div className="w-14 h-14 bg-cream rounded-2xl flex items-center justify-center text-caramel shrink-0">
                       <Phone size={24} />
                    </div>
                    <div className="space-y-2">
                       <h3 className="font-serif text-2xl">Call Us</h3>
                       <p className="text-chocolate font-bold text-xl">{STORE_INFO.phone}</p>
                       <p className="text-chocolate/50 text-sm">For flavor status & order inquiries</p>
                    </div>
                 </div>
              </div>

              {/* Socials card */}
              <div className="bg-chocolate text-white p-12 rounded-[3.5rem] flex flex-col sm:flex-row items-center justify-between gap-8">
                 <div className="text-center sm:text-left">
                    <h3 className="font-serif text-3xl mb-2">Social Hub</h3>
                    <p className="text-white/60 text-sm italic">Follow for flavor drops & daily smiles.</p>
                 </div>
                 <div className="flex gap-4">
                    <a href="#" className="w-16 h-16 rounded-full bg-white/10 hover:bg-caramel flex items-center justify-center transition-all">
                       <Instagram size={28} />
                    </a>
                    <a href="#" className="w-16 h-16 rounded-full bg-white/10 hover:bg-caramel flex items-center justify-center transition-all">
                       <Facebook size={28} />
                    </a>
                 </div>
              </div>
           </div>

           {/* Map / Form placeholder */}
           <div className="space-y-8">
              <div className="aspect-square lg:aspect-auto lg:h-full bg-vanilla rounded-[3.5rem] overflow-hidden border border-vanilla shadow-inner relative group">
                 <img
                    src="https://images.unsplash.com/photo-1549419165-2bc8527a421b?q=80&w=1200"
                    alt="Map representation"
                    className="w-full h-full object-cover filter saturate-50 brightness-90 group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-chocolate/20 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl text-center max-w-xs">
                       <h4 className="font-serif text-2xl mb-2">Find us in <br /> <span className="italic text-caramel">Downtown La Plata</span></h4>
                       <p className="text-chocolate/60 text-sm mb-6">Experience the best premium homemade ice cream in Southern Maryland.</p>
                       <button className="bg-chocolate text-white w-full py-3 rounded-full text-xs font-bold uppercase tracking-widest">
                          Get Directions
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Newsletter */}
        <div className="bg-cream py-20 px-4 md:px-20 text-center border-t border-vanilla">
           <div className="max-w-2xl mx-auto space-y-8">
              <h2 className="text-4xl font-serif">Join the <span className="text-caramel italic">Flavor Lovers</span> Club</h2>
              <p className="text-chocolate/60 italic leading-relaxed">
                Stay updated on monthly flavor rotations, special events, and exclusive seasonal offers delivered straight to your inbox.
              </p>
              <form className="flex flex-col sm:flex-row gap-4">
                 <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-grow bg-white border border-vanilla rounded-full py-4 px-8 outline-none focus:border-caramel transition-colors"
                 />
                 <button className="bg-chocolate text-white px-10 py-4 rounded-full font-bold hover:bg-caramel transition-all">
                    Subscribe
                 </button>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
}

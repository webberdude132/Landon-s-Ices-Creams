import React from 'react';
import { motion } from 'motion/react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: "Do you offer dairy-free options?",
    a: "Yes! We take pride in our non-dairy flavor line, handcrafted with coconut or almond milk bases. Our founding story is rooted in dietary sensitivity, so we always offer a rotating selection of safe, delicious dairy-free scoops."
  },
  {
    q: "Are all your ice creams homemade?",
    a: "Every single scoop is homemade right on our premises in La Plata, MD. We don't believe in mass-produced shortcuts. We craft in small batches to ensure premium quality and peak freshness."
  },
  {
    q: "Do you rotate your flavors?",
    a: "Constantly! While we have local favorites that stay in the case, we rotate dozens of seasonal and experimental flavors throughout the month. If you have a specific flavor in mind, we recommend calling ahead."
  },
  {
    q: "Do you cater events?",
    a: "We love parties! From birthdays to community socials and corporate events, we offer flexible catering packages. Check out our Catering & Events page for more details or to submit an inquiry."
  },
  {
    q: "Where exactly are you located?",
    a: "We are located at 505 Charles Street, La Plata, MD 20646. Directly in the heart of our beautiful Southern Maryland community."
  },
  {
    q: "What are your hours?",
    a: "We are open Monday from 3:00 PM to 9:00 PM, and Tuesday through Sunday from 12:00 PM to 9:00 PM."
  }
];

export default function FAQ() {
  return (
    <div className="pt-32 pb-20 px-6 bg-cream min-h-screen">
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-4">
          <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">Good to Know</span>
          <h1 className="text-6xl font-serif">Common Queries</h1>
          <p className="text-lg text-chocolate/70 italic">
            Everything you need to know about your next visit to Landon's.
          </p>
        </header>

        <div className="space-y-4">
           {FAQS.map((faq, i) => (
             <motion.details
               key={i}
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.05 }}
               className="group bg-white rounded-3xl border border-vanilla overflow-hidden shadow-sm hover:shadow-md transition-all"
             >
                <summary className="list-none p-8 flex items-center justify-between cursor-pointer group-hover:bg-vanilla/30 transition-colors">
                   <h3 className="text-xl font-serif italic text-chocolate">{faq.q}</h3>
                   <div className="w-10 h-10 rounded-full border border-vanilla flex items-center justify-center text-caramel group-open:rotate-180 transition-transform">
                      <ChevronDown size={20} />
                   </div>
                </summary>
                <div className="px-8 pb-8 text-chocolate/70 leading-relaxed font-light text-lg">
                   {faq.a}
                </div>
             </motion.details>
           ))}
        </div>

        <div className="text-center bg-chocolate text-white py-16 px-8 rounded-[4rem] flex flex-col items-center space-y-8">
           <HelpCircle className="text-caramel" size={48} />
           <h3 className="text-3xl font-serif">Still have questions?</h3>
           <p className="text-white/70 max-w-md mx-auto italic">
             We're always here to help. Reach out to us via our contact page or give us a call directly.
           </p>
           <button className="bg-caramel text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
             Get In Touch
           </button>
        </div>
      </div>
    </div>
  );
}

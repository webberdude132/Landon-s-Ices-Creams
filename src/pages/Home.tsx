import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Heart, MapPin, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STORE_INFO, FLAVORS, REVIEWS } from '../data/content';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1572314493208-49033629e469?q=80&w=2000&auto=format&fit=crop"
            alt="Delicious Ice Cream"
            className="w-full h-full object-cover brightness-[0.7] transform scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-chocolate/40 via-transparent to-cream"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase tracking-[0.4em] text-sm font-bold text-vanilla mb-6 block">
              Handcrafted in La Plata, Maryland
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif leading-[0.85] mb-8 drop-shadow-2xl">
              Southern Maryland's <br />
              <span className="italic text-caramel">Favorite Scoop</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Crafted in small batches with premium ingredients, bold flavors, and hometown heart.
              Since 2019, we've been serving happiness, one scoop at a time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/flavors"
                className="bg-caramel text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-vanilla hover:text-chocolate transition-all flex items-center gap-2 shadow-2xl shadow-caramel/30"
              >
                Explore Flavors <ArrowRight size={20} />
              </Link>
              <a
                href={STORE_INFO.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-chocolate transition-all"
              >
                Order Online
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Accents */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-chocolate opacity-50">
           <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to discover</span>
           <motion.div
             animate={{ y: [0, 10, 0] }}
             transition={{ repeat: Infinity, duration: 2 }}
             className="w-px h-12 bg-linear-to-b from-chocolate to-transparent"
           />
        </div>
      </section>

      {/* Featured Features Section */}
      <section className="py-32 px-6 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: <Award className="text-caramel" size={40} />,
                title: "Small Batch Premium",
                desc: "Every batch is handcrafted on-premises with the highest quality cream and ingredients."
              },
              {
                icon: <Heart className="text-strawberry" size={40} />,
                title: "Allergy Conscious",
                desc: "Founded on the mission to provide safe, clean treats. We take cross-contamination seriously."
              },
              {
                icon: <Star className="text-gold" size={40} />,
                title: "Community Roots",
                desc: "Proudly family-owned and deeply rooted in the La Plata and Southern MD neighborhood."
              }
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group"
              >
                <div className="mb-6 p-4 bg-vanilla rounded-2xl w-fit group-hover:rotate-6 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{f.title}</h3>
                <p className="text-chocolate/70 leading-relaxed italic">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Flavors Showcase */}
      <section className="py-32 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
               <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold">The Favorites</span>
               <h2 className="text-5xl md:text-6xl font-serif">Crafting Local <br />Legends Daily</h2>
            </div>
            <Link to="/flavors" className="text-chocolate font-bold border-b-2 border-chocolate pb-1 hover:text-caramel hover:border-caramel transition-all">
              View All 40+ Flavors
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {FLAVORS.slice(0, 2).map((flavor, i) => (
              <motion.div
                key={flavor.id}
                initial={{ opacity: 0, x: i === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={flavor.image}
                  alt={flavor.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-chocolate/80 via-transparent to-transparent flex flex-col justify-end p-8 md:p-12">
                   <span className="bg-vanilla text-chocolate text-[10px] uppercase font-bold px-3 py-1 rounded-full w-fit mb-4">
                     Best Seller
                   </span>
                   <h3 className="text-3xl md:text-4xl font-serif text-white mb-2">{flavor.name}</h3>
                   <p className="text-white/80 font-light italic mb-6 max-w-md">{flavor.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Spotlight */}
      <section className="bg-vanilla py-32 px-6 relative overflow-hidden">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
               <img
                 src="https://images.unsplash.com/photo-1505394033323-4246bd44d4d5?q=80&w=1000&auto=format&fit=crop"
                 alt="Spring Flavors"
                 className="rounded-3xl shadow-2xl transform -rotate-1"
                 referrerPolicy="no-referrer"
               />
            </div>
            <div className="space-y-8 order-1 lg:order-2">
               <span className="text-caramel uppercase tracking-[0.3em] text-xs font-bold italic">Spring Rotation</span>
               <h2 className="text-5xl md:text-7xl font-serif leading-tight">Taste the Seasons in Every Scoop</h2>
               <p className="text-xl text-chocolate/80 leading-relaxed italic">
                 From our Honey Lavender in the spring to Naughty Nog in the winter, we believe ice cream should change with the local MD seasons.
               </p>
               <ul className="space-y-4">
                 {['Locally Sourced Fruit', 'Artisanal Spices', 'Dairy-Free Options', 'Monthly Specialties'].map((item) => (
                   <li key={item} className="flex items-center gap-3 text-chocolate/90 font-medium italic">
                     <div className="w-2 h-2 rounded-full bg-caramel" /> {item}
                   </li>
                 ))}
               </ul>
            </div>
         </div>
      </section>

      {/* Review Teaser */}
      <section className="py-32 px-6 bg-cream">
         <div className="max-w-3xl mx-auto text-center space-y-12">
            <div className="flex justify-center gap-2">
               {[1,2,3,4,5].map(i => <Star key={i} className="text-gold fill-gold" size={24} />)}
            </div>
            <motion.blockquote
              key={REVIEWS[0].id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-3xl md:text-4xl font-serif italic text-chocolate italic leading-snug"
            >
              "{REVIEWS[0].text}"
            </motion.blockquote>
            <cite className="block not-italic">
               <span className="text-chocolate font-bold tracking-widest uppercase text-sm block mb-1">
                 {REVIEWS[0].name}
               </span>
               <span className="text-chocolate/50 text-xs">Happy Local Customer</span>
            </cite>
            <Link to="/reviews" className="inline-block mt-8 text-caramel font-bold border-b border-caramel">
              Read 500+ More Reviews
            </Link>
         </div>
      </section>
    </div>
  );
}

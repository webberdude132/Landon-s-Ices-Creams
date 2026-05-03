import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShoppingCart, IceCream } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { STORE_INFO } from '../data/content';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Flavors', href: '/flavors' },
  { name: 'Menu', href: '/menu' },
  { name: 'Our Story', href: '/story' },
  { name: 'Catering', href: '/catering' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Connect', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-caramel rounded-full flex items-center justify-center text-white scale-100 group-hover:scale-110 transition-transform">
            <IceCream size={24} />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-chocolate">
            Landon's
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors hover:text-caramel uppercase tracking-widest',
                  isActive ? 'text-caramel' : 'text-chocolate/70'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
          <a
            href={STORE_INFO.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-chocolate text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-caramel transition-colors shadow-lg shadow-chocolate/20 flex items-center gap-2"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-chocolate p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-vanilla p-6 flex flex-col gap-4 lg:hidden shadow-xl"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'text-xl font-serif py-2',
                    isActive ? 'text-caramel font-bold underline underline-offset-8' : 'text-chocolate'
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
            <a
              href={STORE_INFO.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-caramel text-white py-4 rounded-xl text-center font-bold text-lg"
            >
              Order Online
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}
export function Footer() {
  return (
    <footer className="bg-chocolate text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-chocolate">
              <IceCream size={24} />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight">Landon's</span>
          </Link>
          <p className="text-white/60 leading-relaxed font-light italic">
            "Southern Maryland’s Favorite Homemade Ice Cream. Crafted in small batches with premium ingredients."
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            {['Instagram', 'Facebook', 'TikTok'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-chocolate transition-all"
              >
                <span className="sr-only">{platform}</span>
                <span className="text-[10px] uppercase tracking-tighter font-bold">{platform[0]}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/70">
            <li><Link to="/flavors" className="hover:text-caramel transition-colors">Ice Cream Flavors</Link></li>
            <li><Link to="/menu" className="hover:text-caramel transition-colors">Our Full Menu</Link></li>
            <li><Link to="/story" className="hover:text-caramel transition-colors">Management Story</Link></li>
            <li><Link to="/catering" className="hover:text-caramel transition-colors">Catering & Events</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Visit Us</h4>
          <div className="space-y-4 text-white/70">
            <p>{STORE_INFO.address}</p>
            <div>
              {STORE_INFO.hours.map((h) => (
                <p key={h.day}>{h.day}: {h.time}</p>
              ))}
            </div>
            <p className="font-bold text-white">{STORE_INFO.phone}</p>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-6">Stay Sweet</h4>
          <p className="text-white/60 mb-6 text-sm">Join our Ice Cream Lovers Club for flavor alerts & special offers.</p>
          <form className="relative">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 text-sm outline-none focus:border-caramel transition-colors"
            />
            <button className="absolute right-2 top-1.5 bg-caramel text-white px-4 py-1.5 rounded-full text-xs font-bold hover:scale-105 transition-transform">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="mt-10 text-center text-white/30 text-xs tracking-widest uppercase">
        © {new Date().getFullYear()} Landon's Ices & Creams. All rights reserved.
      </div>
    </footer>
  );
}

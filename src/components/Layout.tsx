import { Link, Outlet } from 'react-router-dom';
import { ShoppingBag, Menu as MenuIcon, X } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Order Online', path: '/order' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#fdfbf7] text-[#4a3b32]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-xl">
                J
              </div>
              <span className="font-bold text-2xl tracking-tight text-[#f97316]">J.CO Donuts</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-sm font-medium hover:text-[#f97316] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/order"
                className="bg-[#f97316] text-white px-5 py-2.5 rounded-full font-medium hover:bg-[#ea580c] transition-colors flex items-center gap-2 shadow-md shadow-orange-500/20"
              >
                <ShoppingBag size={18} />
                Order Now
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-[#4a3b32]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-3 py-3 text-base font-medium hover:bg-orange-50 hover:text-[#f97316] rounded-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#2d241e] text-[#e6dfd8] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#f97316] rounded-full flex items-center justify-center text-white font-bold text-sm">
                J
              </div>
              <span className="font-bold text-xl text-white">J.CO Donuts</span>
            </div>
            <p className="text-sm opacity-80 mb-6">
              Sharing the joy of premium donuts and freshly brewed coffee since 2005.
            </p>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] cursor-pointer transition-colors">
                <span className="sr-only">Facebook</span>
                f
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] cursor-pointer transition-colors">
                <span className="sr-only">Instagram</span>
                ig
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] cursor-pointer transition-colors">
                <span className="sr-only">Twitter</span>
                t
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/menu" className="hover:text-[#f97316]">Our Menu</Link></li>
              <li><Link to="/order" className="hover:text-[#f97316]">Order Online</Link></li>
              <li><Link to="/about" className="hover:text-[#f97316]">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-[#f97316]">Latest News</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/contact" className="hover:text-[#f97316]">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-[#f97316]">FAQs</Link></li>
              <li><a href="#" className="hover:text-[#f97316]">Store Locator</a></li>
              <li><a href="#" className="hover:text-[#f97316]">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Newsletter</h3>
            <p className="text-sm opacity-80 mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/10 border border-white/20 rounded-md px-3 py-2 text-sm w-full focus:outline-none focus:border-[#f97316]"
              />
              <button className="bg-[#f97316] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#ea580c] transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 text-center text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} J.Co Donuts & Coffee. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

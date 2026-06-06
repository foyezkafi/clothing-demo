import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      {/* Top Footer */}
      <div className="max-w-[1440px] mx-auto px-4 py-20 px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand Info */}
          <div className="space-y-8">
            <div className="bg-white text-black inline-block px-4 py-2 font-black text-2xl tracking-tighter">KAFI</div>
            <p className="text-gray-400 text-xs leading-relaxed font-light">
              KAFI is a premium lifestyle brand based in Bangladesh, dedicated to bringing the finest quality Men's ethnic and casual wear to your wardrobe.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-gray-400 text-xs hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="text-gray-400 text-xs hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/shop?category=panjabi" className="text-gray-400 text-xs hover:text-white transition-colors">Panjabi Collection</Link></li>
              <li><Link to="/contact" className="text-gray-400 text-xs hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-8">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold">Customer Care</h3>
            <ul className="space-y-4">
              <li><Link to="/shipping" className="text-gray-400 text-xs hover:text-white transition-colors">Shipping Policy</Link></li>
              <li><Link to="/return" className="text-gray-400 text-xs hover:text-white transition-colors">Return & Refund</Link></li>
              <li><Link to="/terms" className="text-gray-400 text-xs hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-400 text-xs hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold">Store Location</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400 text-xs">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Head Office: House-12, Road-2, Block-C, Banasree, Dhaka-1219, Bangladesh.</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-xs">
                <Phone size={16} className="flex-shrink-0" />
                <span>+880 1234 567890</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400 text-xs">
                <Mail size={16} className="flex-shrink-0" />
                <span>info@kafibd.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/5 py-8">
        <div className="max-w-[1440px] mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">
            &copy; {new Date().getFullYear()} KAFI BD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-4 opacity-30">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}

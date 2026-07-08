import React from 'react';
import { Link } from 'react-router-dom';
import { PawPrint, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-primary-600 font-bold text-lg">
              <PawPrint className="h-6 w-6" />
              <span className="font-extrabold tracking-tight text-gray-800">
                Paw<span className="text-primary-600">Home</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              Connecting adoptable pets with loving, forever homes. Every tail wagged, purr shared, and song sung is a life transformed.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/pets" className="text-gray-500 hover:text-primary-600 transition">Browse Pets</Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-500 hover:text-primary-600 transition">Care Resources</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-500 hover:text-primary-600 transition">About Us</Link>
              </li>
              <li>
                <Link to="/about#contact" className="text-gray-500 hover:text-primary-600 transition">Contact Support</Link>
              </li>
            </ul>
          </div>

          {/* Legal / Roles */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4">Shelters & Partners</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Volunteer Program</li>
              <li>Sponsorships</li>
              <li>Shelter Portal</li>
              <li>FAQ Helpdesk</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4">Contact PawHome</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary-500 shrink-0" />
                <span>123 Rescue Way, Suite 400</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary-500 shrink-0" />
                <span>+1 (800) 555-PAWS</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary-500 shrink-0" />
                <a href="mailto:info@pawhome.com" className="hover:text-primary-600 transition">info@pawhome.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-100 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-gray-400 text-xs">
          <p>&copy; {new Date().getFullYear()} PawHome Inc. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            Made with <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" /> for animal welfare.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

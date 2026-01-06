import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Mail, Facebook, Instagram } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-white bg-clip-text text-transparent">
              Kraves
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Experience authentic Kerala homestyle cuisine with a modern twist. We serve healthy,
              delicious meals made with love.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-purple-600 transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-purple-600 transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-purple-300">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/gallery"
                  className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-300 hover:text-purple-300 transition-colors duration-300 text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-purple-300">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3 text-sm">
                <Phone className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+919777446467" className="hover:text-purple-300 transition-colors duration-300">
                    9777 446 467
                  </a>
                  <br />
                  <a href="tel:+918921664646" className="hover:text-purple-300 transition-colors duration-300">
                    8921 664 646
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3 text-sm">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">
                  Korappillil Sans Plaza, Near Water Authority Office, Piravom
                </span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-purple-300">Opening Hours</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300">Mon - Sat: 8:00 AM - 10:00 PM</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300">Sunday: 8:00 AM - 10:00 PM</span>
              </li>
              <li className="mt-4 p-3 bg-purple-600/20 rounded-lg border border-purple-400/30">
                <p className="font-semibold text-purple-300 text-sm">Sunday Brunch Buffet</p>
                <p className="text-gray-300 text-xs mt-1">Special Kerala breakfast spread</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; {currentYear} Kraves Resto Cafe. All rights reserved.</p>
            <p className="mt-2 text-xs">Made with love in Piravom, Kerala</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
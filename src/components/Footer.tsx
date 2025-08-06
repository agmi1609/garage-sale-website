import React from 'react';
import { DollarSign, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-green-500 p-2 rounded-lg">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">Second Chance Collectors</span>
            </div>
            <p className="text-gray-300 mb-4">
              We buy your old stuff for cash, same week. No commissions, no gimmicks - just honest, transparent offers.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Greater Toronto Area</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Available for calls</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-green-400" />
                <span className="text-gray-300">Send us photos to get started</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">What We Buy</h3>
            <div className="text-gray-300 space-y-1">
              <p>• Action Figures & Collectibles</p>
              <p>• Comics & Toys</p>
              <p>• Video Games & Consoles</p>
              <p>• Jewelry & Watches</p>
              <p>• And much more!</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 Second Chance Collectors. Professional buyers serving the Greater Toronto Area.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
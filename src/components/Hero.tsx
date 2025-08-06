import React from 'react';
import { DollarSign, Clock, Shield } from 'lucide-react';

const Hero = () => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            WE BUY <span className="text-green-600">STUFF</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto">
            Moving? Downsizing? Getting rid of old stuff? Let our team take a look 👀
            <br />
            <span className="font-semibold text-green-700">Same week cash for your old items!</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="#contact"
              className="inline-flex items-center bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              <DollarSign className="mr-2 h-6 w-6" />
              Get Cash Today
            </a>
            <a 
              href="#what-we-buy"
              className="inline-flex items-center bg-white text-green-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg border-2 border-green-600"
            >
              See What We Buy
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <DollarSign className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Same Week Cash</h3>
              <p className="text-gray-600">Cash in hand the same week we visit. No waiting, no processing delays.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Transparent Pricing</h3>
              <p className="text-gray-600">We tell you what your stuff is worth and pay 25-40% of value on the spot.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <Clock className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Free Evaluation</h3>
              <p className="text-gray-600">Free home visits across the Greater Toronto Area. No pressure, honest offers.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
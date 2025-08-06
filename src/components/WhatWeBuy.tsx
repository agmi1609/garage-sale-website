import React from 'react';
import { 
  Gamepad2, 
  Camera, 
  Disc, 
  Gem, 
  Puzzle, 
  Trophy, 
  Book, 
  Watch,
  Zap,
  Star
} from 'lucide-react';

const categories = [
  {
    icon: Trophy,
    title: "Action Figures",
    description: "Vintage and modern collectible figures",
    color: "text-red-600"
  },
  {
    icon: Star,
    title: "Collectible Statues",
    description: "Limited edition and rare statues",
    color: "text-purple-600"
  },
  {
    icon: Book,
    title: "Comics",
    description: "Vintage comics and graphic novels",
    color: "text-blue-600"
  },
  {
    icon: Puzzle,
    title: "Toys",
    description: "Classic and modern toys",
    color: "text-green-600"
  },
  {
    icon: Camera,
    title: "Cameras",
    description: "Film and digital cameras",
    color: "text-gray-600"
  },
  {
    icon: Gamepad2,
    title: "Video Games & Consoles",
    description: "Retro and modern gaming systems",
    color: "text-indigo-600"
  },
  {
    icon: Disc,
    title: "Media Collection",
    description: "DVDs, CDs, VHS, Vinyl records",
    color: "text-orange-600"
  },
  {
    icon: Gem,
    title: "Jewelry & Coins",
    description: "Precious metals, coins, bullion",
    color: "text-yellow-600"
  },
  {
    icon: Watch,
    title: "Watches",
    description: "Vintage and luxury timepieces",
    color: "text-teal-600"
  },
  {
    icon: Zap,
    title: "And More!",
    description: "Not sure? Send us photos anyway!",
    color: "text-pink-600"
  }
];

const WhatWeBuy = () => {
  return (
    <section id="what-we-buy" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What We Buy
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're interested in a wide variety of items. Don't see your category? 
            <span className="font-semibold text-green-600"> Send us photos anyway!</span>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index}
                className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center group"
              >
                <div className="mb-4">
                  <Icon className={`h-12 w-12 mx-auto ${category.color} group-hover:scale-110 transition-transform`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {category.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="bg-orange-100 border border-orange-200 rounded-xl p-6 max-w-2xl mx-auto">
            <p className="text-orange-800 font-semibold text-lg">
              🔍 ZERO gatekeeping — we don't care if it's rare or ratty, we'll take a look!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuy;
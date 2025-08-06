import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah M.",
    location: "Toronto",
    rating: 5,
    text: "They came to my house the same day I contacted them! Got cash for all my old video games and comics. Super professional and fair pricing.",
    amount: "$450"
  },
  {
    name: "Michael K.",
    location: "Mississauga",
    rating: 5,
    text: "Moving out of my parents' house and had tons of old stuff. These guys made it so easy - they explained everything they were buying and why.",
    amount: "$680"
  },
  {
    name: "Jennifer L.",
    location: "Brampton",
    rating: 5,
    text: "Downsizing and wasn't sure what any of my late husband's collectibles were worth. They were honest, respectful, and gave me a great price.",
    amount: "$1,200"
  },
  {
    name: "David R.",
    location: "Oakville",
    rating: 5,
    text: "Found old action figures in my basement from the 80s. They knew exactly what they were worth and paid me fairly. No hassle at all!",
    amount: "$320"
  },
  {
    name: "Lisa P.",
    location: "Scarborough",
    rating: 5,
    text: "Had a garage full of old electronics and games. They sorted through everything professionally and explained their pricing. Great experience!",
    amount: "$850"
  },
  {
    name: "Robert T.",
    location: "Etobicoke",
    rating: 5,
    text: "Quick response, same-day visit, and cash in hand. They made selling my collection stress-free and profitable.",
    amount: "$920"
  }
];

const Testimonials = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real testimonials from real people who turned their old stuff into cash. 
            See why dozens of people in the GTA trust us with their items.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">5.0</span>
              </div>
              
              <div className="relative mb-6">
                <Quote className="h-8 w-8 text-green-200 absolute -top-2 -left-2" />
                <p className="text-gray-700 italic pl-6">
                  "{testimonial.text}"
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-600">{testimonial.amount}</p>
                  <p className="text-xs text-gray-500">Cash paid</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Join Them?
            </h3>
            <p className="text-gray-600 mb-6">
              Get started today! Send us photos of your items and get a same-day evaluation.
            </p>
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                window.location.href = '/#contact';
              }}
              className="inline-flex items-center bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Get Your Cash Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
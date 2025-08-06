import React from 'react';
import { Camera, MessageCircle, Eye, DollarSign } from 'lucide-react';

const steps = [
  {
    icon: Camera,
    title: "1. Send Photos",
    description: "Take a few quick pictures of your items and send them to us with a short description.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: MessageCircle,
    title: "2. We'll Contact You",
    description: "We'll get back to you quickly to schedule a free evaluation at your location.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Eye,
    title: "3. Free Evaluation",
    description: "Our team visits your home (free of charge) to assess your items and make an offer.",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: DollarSign,
    title: "4. Get Paid",
    description: "Accept our offer and get cash in hand the same day. No commissions, no waiting!",
    color: "bg-purple-100 text-purple-600"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Getting cash for your stuff is simple. Here's our straightforward process:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="text-center">
                <div className={`w-20 h-20 rounded-full ${step.color} flex items-center justify-center mx-auto mb-6`}>
                  <Icon className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
import React from 'react';
import Link from 'next/link';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
  </svg>
);

const packages = [
  {
    name: "Home Basic",
    speed: "50 Mbps",
    price: "14,94",
    features: [
      "Unlimited Kuota (No FUP)",
      "Ideal for 1-3 devices",
      "Streaming HD",
      "Free Installation Fee",
    ],
    isPopular: false,
  },
  {
    name: "Family Plus",
    speed: "100 Mbps",
    price: "20,92",
    features: [
      "Unlimited Kuota (No FUP)",
      "Ideal for 4-8 devices",
      "Streaming 4K & Gaming",
      "Includes TV Subscription Bonus",
      "Free Installation Fee",
    ],
    isPopular: true,
  },
  {
    name: "Pro Gamer",
    speed: "300 Mbps",
    price: "29,88",
    features: [
      "Unlimited Kuota (No FUP)",
      "Ideal for 10+ devices",
      "Network Priority (Low Latency)",
      "Priority Technical Support",
      "Free Installation Fee",
    ],
    isPopular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p data-aos="zoom-in" className=" text-5xl font-semibold text-blue-600 dark:text-blue-400">
            Packages & Prices
          </p>
          <h2 data-aos="zoom-in" className="mt-2 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl animate-fade-in-up">
            Find the Right Package for You
          </h2>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto animate-fade-in-up delay-100">
           Transparent, no hidden fees. Choose the speed that suits your daily needs.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`
                bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col
                transform transition-all duration-300 hover:scale-105
                ${pkg.isPopular ? 'border-4 border-blue-600 shadow-2xl z-10 scale-105' : 'border border-gray-200 dark:border-gray-700'}
              `}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 -mt-5 left-1/2 -translate-x-1/2">
                  <span data-aos="zoom-up" className="inline-flex items-center px-4 py-1 rounded-full text-sm font-semibold bg-blue-600 text-white shadow-lg">
                   Most Popular
                  </span>
                </div>
              )}

              <h3 data-aos="zoom-up" className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                {pkg.name}
              </h3>
              
              <p data-aos="zoom-up" className="text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
                {pkg.speed}
              </p>
              
              <p data-aos="zoom-up" className="text-xl font-medium text-gray-500 dark:text-gray-400 mb-6">
                $ {pkg.price} <span className="text-base">/ Month</span>
              </p>
              
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <CheckIcon />
                    <span data-aos="zoom-up" className="ml-3 text-gray-600 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-auto">
                <Link data-aos="zoom-up"
                  href="#contact" 
                  className={`
                    block w-full text-center px-6 py-3 rounded-lg text-lg font-bold transition-colors
                    ${pkg.isPopular
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600'}
                  `}
                >
                  Choose Package
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
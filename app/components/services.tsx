import React from 'react';
const services = [
  {
    title: 'Home Internet',
    description: '4K streaming, lag-free gaming, and super-fast browsing for the whole family.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6-4h.01M12 16h.01"></path>
      </svg>
    ),
  },
  {
    title: 'Bussiness Internet',
    description: 'Reliable internet connection with service priority and 24/7 technical support to keep your business running smoothly.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
      </svg>
    ),
  },
  {
    title: 'Internet + TV',
    description: 'Affordable bundle package for super-fast fiber internet along with your favorite premium cable TV channels.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m-9 4h12M3 7h18M3 12h18M3 17h18M5 12h14M5 7h14M5 17h14"></path>
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p data-aos="zoom-in" className="text-4xl font-semibold text-blue-600 dark:text-blue-400">
           Our Services
          </p>
          <h2 data-aos="zoom-in" className="mt-2 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl animate-fade-in-up">
            Connection Solutions for All Needs
          </h2>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto animate-fade-in-up delay-100">
           Whether for personal use at home, streaming, gaming, or critical business operations, we have the right package for you.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.title} 
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mb-6">
                {service.icon}
              </div>
              <h3 data-aos="zoom-in" className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p data-aos="zoom-in" className="text-gray-600 dark:text-gray-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
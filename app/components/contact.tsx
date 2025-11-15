"use client";

import React, { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulir Dikirim:", formData);
    alert("Thank you! Your message has been sent.");
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center">
          <p data-aos="zoom-in" className="text-4xl font-semibold text-blue-600 dark:text-blue-400">
            Contact & Help
          </p>
          <h2 data-aos="zoom-in" className="mt-2 text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl animate-fade-in-up">
            Need Help? Contact Us
          </h2>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto animate-fade-in-up delay-100">
            Our team is ready to assist you 24/7. Whether its questions about packages, reporting issues, or needing technical support.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">

          <div className="space-y-8">
            <div>
              <h3 data-aos="zoom-in" className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">OrnotNet Headquarters</h3>
              <p data-aos="zoom-in" className="text-lg text-gray-600 dark:text-gray-300">
                Jl. Pahlawan 53 Semarang
                <br />
                Semarang, Jawa Tengah, 50123
              </p>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                <svg data-aos="zoom-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h4 data-aos="zoom-up" className="text-xl font-semibold text-gray-900 dark:text-white">Email</h4>
                <p data-aos="zoom-up" className="text-lg text-gray-600 dark:text-gray-300">Contact us for general inquiries.</p>
                <a data-aos="zoom-up" href="mailto:support@ornot.net" className="text-lg text-blue-600 dark:text-blue-400 hover:underline">
                  support@ornot.net
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                <svg data-aos="zoom-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              </div>
              <div>
                <h4 data-aos="zoom-up" className="text-xl font-semibold text-gray-900 dark:text-white">Telepon</h4>
                <p data-aos="zoom-up" className="text-lg text-gray-600 dark:text-gray-300">24 hour customer service.</p>
                <a data-aos="zoom-up" href="tel:+6224123456" className="text-lg text-blue-600 dark:text-blue-400 hover:underline">
                  (024) 123-456
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg space-y-6">
            <div>
              <label data-aos="zoom-up" htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-200">FullName</label>
              <input data-aos="zoom-up"
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label data-aos="zoom-up" htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Email</label>
              <input data-aos="zoom-up"
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label data-aos="zoom-up" htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-200">No. Telepon (Opsional)</label>
              <input data-aos="zoom-up"
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label data-aos="zoom-up" htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-200">Message</label>
              <textarea data-aos="zoom-up"
                id="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>
            <div>
              <button data-aos="zoom-up"
                type="submit"
                className="w-full bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </div>
          </form>

        </div>
      </div>
    </section>
  );
}
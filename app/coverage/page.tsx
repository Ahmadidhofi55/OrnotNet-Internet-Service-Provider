"use client";

import React, { useState } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';

const coverageData: { [key: string]: string[] } = {
  "Kota Semarang": ["Semarang Tengah", "Banyumanik", "Tembalang", "Gayamsari"],
  "Kabupaten Semarang": ["Ungaran Barat", "Ungaran Timur", "Bergas"],
  "Kota Salatiga": ["Sidomukti", "Sidorejo"],
  "Kabupaten Kendal": ["Boja", "Kaliwungu", "Weleri"],
  "Kota Jakarta Selatan": ["Kebayoran Baru", "Cilandak", "Pasar Minggu", "Tebet"],
  "Kota Bandung": ["Coblong", "Sukajadi", "Sumur Bandung"],
  "Kabupaten Bandung": ["Cibiru", "Lembang", "Soreang"],
};

export default function CoveragePage() {
  const [selectedCity, setSelectedCity] = useState("");
  const [districts, setDistricts] = useState<string[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  
  const [result, setResult] = useState<string | null>(null);
  const [isCovered, setIsCovered] = useState(false);

  const cities = Object.keys(coverageData);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const city = e.target.value;
    setSelectedCity(city);
    
    setSelectedDistrict("");
    setDistricts(coverageData[city] || []); 
    setResult(null);
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDistrict(e.target.value);
    setResult(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCity || !selectedDistrict) {
      setResult("Please select your City/District and Subdistrict.");
      setIsCovered(false);
      return;
    }

    const coveredDistricts = coverageData[selectedCity];
    if (coveredDistricts && coveredDistricts.includes(selectedDistrict)) {
      setResult(`Congratulations! Area ${selectedDistrict}, ${selectedCity}has been reached by the OrnotNet network.`);
      setIsCovered(true);
    } else {
      setResult(`Sorry, area${selectedDistrict}, ${selectedCity} currently not available. We will be coming to your area soon!`);
      setIsCovered(false);
    }
  };


  return (
    <div className="bg-white dark:bg-black text-gray-900 dark:text-white">
      
      <div className="py-16 sm:py-24 text-center border-b dark:border-gray-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p data-aos="zoom-in" className="text-5xl font-semibold text-blue-600 dark:text-blue-400">
            Area Coverage
          </p>
          <h1 data-aos="zoom-in" className="mt-2 text-4xl font-extrabold sm:text-5xl animate-fade-in-up">
            Check Network Availability
          </h1>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 animate-fade-in-up delay-100">
          Enter your location to check if OrnotNets super-fast fiber optic network is already available in your area.
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-24">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <form data-aos="zoom-in" onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-8 sm:p-12 rounded-xl shadow-2xl space-y-6">
            <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white">Find Our Network</h2>
            
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                City / Regency
              </label>
              <select
                id="city"
                value={selectedCity}
                onChange={handleCityChange}
                required
                className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500"
              >
                <option value="" disabled>-- Select City/Regency --</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="district" className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                District
              </label>
              <select
                id="district"
                value={selectedDistrict}
                onChange={handleDistrictChange}
                required
                disabled={districts.length === 0} 
                className="mt-1 block w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="" disabled>-- Select District --</option>
                {districts.map((district) => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Check Coverage
              </button>
            </div>
          </form>

          {result && (
            <div className="mt-10">
              <div 
                className={`
                  p-6 rounded-lg shadow-lg border-l-4
                  ${isCovered
                    ? 'bg-green-50 dark:bg-green-900/30 border-green-500'
                    : 'bg-red-50 dark:bg-red-900/30 border-red-500'
                  }
                `}
              >
                <h3 
                  className={`
                    text-xl font-semibold
                    ${isCovered ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}
                  `}
                >
                  {isCovered ? 'Good News!' : 'Sorry'}
                </h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  {result}
                </p>
                {isCovered && (
                  <Link 
                    href="#pricing"
                    className="inline-block mt-4 bg-green-600 text-white hover:bg-green-700 px-6 py-2 rounded-lg font-bold transition-colors"
                  >
                   See Our Packages
                  </Link>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
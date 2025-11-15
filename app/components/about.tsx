import Image from 'next/image';
import Link from 'next/link';

export default function AboutSection() {
  return (
    <section id="about" className="bg-white dark:bg-black text-gray-900 dark:text-white">
      <div className="py-16 sm:py-24 text-center border-t border-b dark:border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p data-aos="zoom-in" className="text-5xl font-semibold text-blue-600 dark:text-blue-400">
            About Us
          </p>
          <h1 data-aos="zoom-in" className="mt-2 text-4xl font-extrabold sm:text-5xl animate-fade-in-up">
            Connecting You with the Future
          </h1>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 animate-fade-in-up delay-100">
            OrnotNet was founded with a simple mission: to provide fast, stable, and affordable internet connections for everyone.
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-4" data-aos="zoom-in">Our Mission & Vision</h2>
              <p data-aos="zoom-in" className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Our vision is to become the leading internet provider that empowers Indonesias digital community.
              </p>
              <p data-aos="zoom-in" className="text-gray-600 dark:text-gray-300">
                We are committed to continually innovating, expanding our reach, and providing the best customer service that exceeds expectations.
              </p>
            </div>
            <div className="md:w-1/2">
              <Image data-aos="flip-left"
                src="/aboutmision.svg"
                alt="Tim OrnotNet"
                width={500}
                height={400}
                className="rounded-lg shadow-lg object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse items-center gap-8">
            <div className="md:w-1/2">
              <h2 data-aos="zoom-in" className="text-3xl font-bold mb-4">100% Fiber Optic Technology</h2>
              <p data-aos="zoom-in" className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Speed is no longer an issue. We use 100% Fiber Optic (FTTH) infrastructure to deliver high-speed connections directly to your home.
              </p>
              <p data-aos="zoom-in" className="text-gray-600 dark:text-gray-300">
                Forget buffering, lag while gaming, or interrupted video calls. Enjoy a stable connection 24/7, no matter the weather.
              </p>
            </div>
            <div className="md:w-1/2">
              <Image data-aos="flip-right"
                src="/aboutfiber.svg"
                alt="Kabel Fiber Optik"
                width={500}
                height={400}
                className="rounded-lg shadow-lg object-cover"
              />
            </div>
          </div>

          <div>
            <h2 data-aos="zoom-in" className="text-3xl font-bold text-center mb-12">Why Choose OrnotNet?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mx-auto mb-4">
                  <svg data-aos="flip-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h3 data-aos="flip-up" className="text-xl font-semibold mb-2">Quick Installation</h3>
                <p data-aos="flip-up" className="text-gray-600 dark:text-gray-300">Our professional team is ready to set up your connection within 24 hours.</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mx-auto mb-4">
                  <svg data-aos="flip-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h3 data-aos="flip-up" className="text-xl font-semibold mb-2">24/7 Support</h3>
                <p data-aos="flip-up" className="text-gray-600 dark:text-gray-300">Our customer service is always available, whenever you need assistance.</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mx-auto mb-4">
                  <svg data-aos="flip-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12l9-3-9 13.5v-6H3l9-4.5z"></path></svg>
                </div>
                <h3 data-aos="flip-up" className="text-xl font-semibold mb-2">Unlimited Data</h3>
                <p data-aos="flip-up" className="text-gray-600 dark:text-gray-300">Enjoy unlimited internet without worrying about the FUP (Fair Usage Policy).</p>
              </div>
            </div>
          </div>

          <div className="text-center pt-16">
            <h2 data-aos="zoom-in" className="text-3xl font-bold mb-4">Ready to Join?</h2>
            <p data-aos="zoom-in" className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Check out our internet packages or see coverage in your area.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link data-aos="flip-left"
                href="#pricing"
                className="block w-full sm:w-auto bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-full text-lg font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                See Our Packages
              </Link>
              <Link data-aos="flip-right"
                href="/coverage"
                className="block w-full sm:w-auto bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 px-8 py-3 rounded-full text-lg font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Check Coverage Area
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
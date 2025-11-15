import Image from "next/image";
import Link from "next/link";
export default function Hero() {
  return (
    <div className="relative">
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.svg"
          alt="Jaringan Internet Fiber Optik"
          fill

          quality={60}
          className="object-cover opacity-20"
          priority
        />
      </div>


      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12">
        <p data-aos="zoom-in-up" className="text-lg font-medium text-blue-600 mb-4 animate-fade-in-up">
          Unlimited Connection, Better Life
        </p>

        <h1 data-aos="zoom-in-up" className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6 animate-fade-in-up delay-100">
          Fast and Stable Internet <br className="hidden sm:inline" /> for All Your Needs
        </h1>

        <p data-aos="zoom-in-up" className="max-w-3xl mx-auto text-xl text-blue-400 mb-10 animate-fade-in-up delay-200">
          Enjoy browsing, streaming, gaming, and working without interruptions. We are here with the latest fiber optic technology for maximum speed and reliability.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up delay-300">
          <Link data-aos="flip-left"
            href="#pricing"
            className="bg-white text-blue-700 hover:bg-blue-100 px-8 py-3 rounded-full text-lg font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            See Our Packages
          </Link>
          <Link data-aos="flip-right"
            href="#contact"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-700 px-8 py-3 rounded-full text-lg font-bold shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </div>
  );
}
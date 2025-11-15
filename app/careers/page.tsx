import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Career | OrnotNet - Join Our Team and Build the Future of Connectivity', 
  description: 'Discover your career opportunities at OrnotNet. We are looking for the best talent to join our team and build the future of connectivity.',
};

const jobListings = [
  {
    id: 1,
    title: 'Network Technician (Field Technician)',
    location: 'Semarang, Jawa Tengah',
    type: 'Full-time',
    description: 'Responsible for new installations, maintenance, and repair of fiber optic networks at customer locations. Requires good technical and communication skills.',
  },
  {
    id: 2,
    title: 'Customer Support Specialist',
    location: 'Remote / WFH',
    type: 'Full-time',
    description: 'Being at the forefront of serving customers. Answering inquiries, resolving technical issues (first-level support), and ensuring customer satisfaction.',
  },
  {
    id: 3,
    title: 'Sales Executive (B2B)',
    location: 'Jakarta Selatan, DKI Jakarta',
    type: 'Full-time',
    description: 'Focus on selling internet packages for the business (B2B) segment. Looking for new clients, managing accounts, and achieving sales targets.',
  },
];

const PerkIcon = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 mx-auto mb-4">
    {children}
  </div>
);

export default function CareersPage() {
  return (
    <div className="bg-white dark:bg-black text-gray-900 dark:text-white">n  
      <div className="py-16 sm:py-24 text-center border-b dark:border-gray-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p data-aos="zoom-in" className="text-5xl font-semibold text-blue-600 dark:text-blue-400">
            Career at OrnotNet
          </p>
          <h1 data-aos="zoom-in" className="mt-2 text-4xl font-extrabold sm:text-5xl animate-fade-in-up">
           Join Our Team
          </h1>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 animate-fade-in-up delay-100">
           We are a team passionate about innovation and connectivity. We believe that fast and reliable internet access is a right. If you share the same passion, we want you to join us.
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 data-aos="zoom-in" className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Why Work at OrnotNet?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="text-center">
              <PerkIcon>
                <svg data-aos="flip-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              </PerkIcon>
              <h3 data-aos="flip-up" className="text-xl font-semibold mb-2">Innovation & Growth</h3>
              <p data-aos="flip-up" className="text-gray-600 dark:text-gray-300">You will work with the latest technology in a fast-growing industry.</p>
            </div>
            
            <div className="text-center">
              <PerkIcon>
                <svg data-aos="flip-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-2.87m-1.644-3.14a4 4 0 11-5.99-5.99 4 4 0 015.99 5.99zM12 11h.01M12 12h.01M12 13h.01M12 14h.01M12 15h.01M12 16h.01M12 17h.01M12 18h.01M12 19h.01M12 20h.01"></path></svg>
              </PerkIcon>
              <h3 data-aos="flip-up" className="text-xl font-semibold mb-2">Collaborative Environment</h3>
              <p data-aos="flip-up" className="text-gray-600 dark:text-gray-300">We are a solid team, supportive of each other, and appreciative of new ideas.</p>
            </div>
            
            <div className="text-center">
              <PerkIcon>
                <svg data-aos="flip-up" className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0-8c-1.11 0-2.08.402-2.599 1M12 12V6.5m0 5.5v2m0-2c-1.11 0-2.08.402-2.599 1"></path></svg>
              </PerkIcon>
              <h3 data-aos="flip-up" className="text-xl font-semibold mb-2">Competitive Benefit</h3>
              <p data-aos="flip-up" className="text-gray-600 dark:text-gray-300">We offer attractive salary packages, insurance, and bonuses.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 data-aos="zoom-in" className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Current Job Openings</h2>

          <div className="space-y-8">
            {jobListings.length > 0 ? (
              jobListings.map((job) => (
                <div key={job.id} className="bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl hover:border-blue-500">
                  <div className="sm:flex sm:items-center sm:justify-between">
                    <h3 data-aos="zoom-in" className="text-2xl font-bold text-blue-600 dark:text-blue-400">{job.title}</h3>
                    <span data-aos="zoom-in" className="mt-2 sm:mt-0 inline-block bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-semibold">
                      {job.type}
                    </span>
                  </div>
                  <p data-aos="zoom-in" className="mt-2 font-medium text-gray-600 dark:text-gray-400">
                    Location: {job.location}
                  </p>
                  <p data-aos="zoom-in" className="mt-4 text-gray-700 dark:text-gray-300">
                    {job.description}
                  </p>
                  <a data-aos="zoom-in"
                    href={`mailto:hr@ornot.net?subject=Lamaran untuk Posisi: ${job.title}`}
                    className="inline-block mt-6 bg-blue-600 text-white hover:bg-blue-700 px-6 py-2 rounded-lg font-bold transition-colors"
                  >
                    Apply Now
                  </a>
                </div>
              ))
            ) : (
              <p data-aos="zoom-in" className="text-center text-xl text-gray-500 dark:text-gray-400">
               Currently, there are no available openings. Please check back later.
              </p>
            )}
          </div>

          <div className="mt-20 text-center p-8 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <h3 data-aos="zoom-in" className="text-2xl font-bold text-gray-900 dark:text-white">Cant Find the Right Position?</h3>
            <p data-aos="zoom-in" className="mt-4 text-lg text-gray-600 dark:text-gray-300">
             We are always open to great talents. Send your CV and portfolio (if available) to our email. We will contact you if there is a suitable position in the future.
            </p>
            <a data-aos="zoom-in"
              href="mailto:hr@ornot.net?subject=Lamaran Terbuka (Open Application)"
              className="inline-block mt-6 bg-gray-700 text-white hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500 px-8 py-3 rounded-lg font-bold transition-colors"
            >
              Send Our Cv
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
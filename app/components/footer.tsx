import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <div className="w-full text-gray-900 dark:text-white">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
            company
          </h3>
          <ul className="space-y-3">
            <li><Link href="#about" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">About</Link></li>
            <li><Link href="/careers" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Career</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
            Services
          </h3>
          <ul className="space-y-3">
            <li><Link href="#pricing" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Packages</Link></li>
            <li><Link href="/coverage" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Coverage</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
            assistance
          </h3>
          <ul className="space-y-3">
            <li><Link href="#contact" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">contact us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase">
            Legal
          </h3>
          <ul className="space-y-3">
            <li><Link href="/privacy" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-blue-600 dark:hover:text-blue-500 transition-colors">Terms & Condition</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 sm:flex sm:items-center sm:justify-between">
        
        <div className="flex items-center mb-4 sm:mb-0">
          <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <Image 
              src="/logo.svg" 
              width={24} 
              height={24} 
              className="h-6 w-auto" 
              alt="Logo Perusahaan" 
            />
            <span className="text-sm font-semibold whitespace-nowrap dark:text-white">
              OrnotNet 
            </span>
          </Link>
          <span className="ml-4 text-sm text-gray-500 dark:text-gray-400">
            © Ornot Group {new Date().getFullYear()}. All Rights Reserved.
          </span>
        </div>

        <div className="flex space-x-5">
          <Link href="#" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-500">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
            <span className="sr-only">Facebook page</span>
          </Link>
          <Link href="#" className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-500">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
            <span className="sr-only">Twitter page</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
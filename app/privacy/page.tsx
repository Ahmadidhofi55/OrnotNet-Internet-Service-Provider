import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy - OrnotNet ', 
  description: 'Understand how OrnotNet collects, uses, and protects your personal data and information when you use our services.',
};

const PolicySection = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="mb-10">
    <h2 data-aos="zoom-in" className="text-3xl font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-300 dark:border-gray-700 pb-2">
      {title}
    </h2>
    <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300">
      {children}
    </div>
  </div>
);

const PolicySubSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="mt-6 mb-4">
    <h3 data-aos="zoom-in" className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
      {title}
    </h3>
    <div className="space-y-3 text-gray-600 dark:text-gray-300">
      {children}
    </div>
  </div>
);

export default function PrivacyPage() {
  const effectiveDate = new Date().toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="bg-white dark:bg-black text-gray-900 dark:text-white">
      <div className="py-16 sm:py-24 text-center border-b dark:border-gray-700">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p data-aos="zoom-in" className="text-5xl font-semibold text-blue-600 dark:text-blue-400">
            Legal
          </p>
          <h1 data-aos="zoom-in" className="mt-2 text-4xl font-extrabold sm:text-5xl animate-fade-in-up">
            Privacy Policy
          </h1>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 animate-fade-in-up delay-100">
            Effective Date: {effectiveDate}
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <PolicySection title="Introduction">
            <p data-aos="zoom-in">
              This Privacy Policy explains how OrnotNet (we) collect, use, disclose, and protect your personal information when you use our internet services, websites, and applications (collectively referred to as the Services).
            </p>
            <p data-aos="zoom-in">
              We are committed to protecting your privacy. By using our Services, you agree to the collection and use of information in accordance with this policy.
            </p>
          </PolicySection>

          <PolicySection title="Information We Collect">
            <PolicySubSection title="Personal Identification Information">
              <p data-aos="zoom-in">
                We may collect personally identifiable information from you, such as:
              </p>
              <ul data-aos="zoom-in" className="list-disc list-inside space-y-1">
                <li>Full name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Service installation address</li>
                <li>Billing information (such as credit card or bank account number, processed by our payment partners)</li>
                <li>Identification number (ID card/drivers license) for registration verification</li>
              </ul>
            </PolicySubSection>

            <PolicySubSection title="Service Usage Information">
              <p data-aos="zoom-in">
                When you use our Services, we automatically collect certain information, including:
              </p>
              <ul  className="list-disc list-inside space-y-1">
                <li data-aos="zoom-in">IP address (Internet Protocol)</li>
                <li data-aos="zoom-in">Data traffic (such as the amount of data downloaded and uploaded)</li>
                <li data-aos="zoom-in">Device information (device type, operating system)</li>
                <li data-aos="zoom-in">Activity logs (connection time, duration)</li>
              </ul>
            </PolicySubSection>

            <PolicySubSection title="Cookies and Tracking Technology">
              <p data-aos="zoom-in">
                We use cookies and similar tracking technologies to track activity on our Services and store certain information. This helps us improve website functionality, analyze usage, and for marketing purposes.
              </p>
            </PolicySubSection>
          </PolicySection>

          <PolicySection title="How We Use Your Information">
            <p data-aos="zoom-in">
              OrnotNet uses the data collected for various purposes:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li data-aos="zoom-in">To provide and maintain our Services, including installation and repairs.</li>
              <li data-aos="zoom-in">To manage your account and process billing payments.</li>
              <li data-aos="zoom-in">To provide customer support and answer your questions.</li>
              <li data-aos="zoom-in">To monitor the use of our network to ensure stability and security.</li>
              <li data-aos="zoom-in">To inform you about changes to our Services, promotions, or special offers (you can opt out at any time).</li>
              <li data-aos="zoom-in">To comply with applicable legal and regulatory obligations.</li>
            </ul>
          </PolicySection>

          <PolicySection title="Sharing and Disclosure of Information">
            <p data-aos="zoom-in">
             We do not sell or rent your personal information to third parties. We may only disclose your information in the following situations:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li data-aos="zoom-in">
                <strong>Third-Party Service Providers:</strong> To partners who help us operate the Services (for example, payment processors, installation technicians) who are under contract to maintain the confidentiality of data.
              </li>
              <li data-aos="zoom-in">
                <strong>Legal Obligations:</strong> If required by law, court summons, or a legitimate government order to do so.
              </li>
              <li data-aos="zoom-in">
                <strong>Protection of Rights:</strong> To protect and defend the rights or property of OrnotNet, as well as the safety of our customers or the public.
              </li>
            </ul>
          </PolicySection>

          <PolicySection title="Data Security">
            <p data-aos="zoom-in">
              Your data security is very important to us. We implement reasonable administrative, technical, and physical security measures to protect your personal information from unauthorized access, use, or disclosure.
            </p>
            <p data-aos="zoom-in">
              However, it should be noted that no method of transmission over the internet or electronic storage is 100% secure.
            </p>
          </PolicySection>

          <PolicySection title="Changes to This Privacy Policy">
            <p data-aos="zoom-in">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the Effective Date at the top.
            </p>
            <p data-aos="zoom-in">
              You are advised to review this Privacy Policy periodically for any changes.
            </p>
          </PolicySection>

          <PolicySection title="Contact Us">
            <p data-aos="zoom-in">
              If you have any questions about this Privacy Policy, please contact us through the page <Link href="#contact" className="text-blue-600 dark:text-blue-400 hover:underline">Contact Us</Link> or
              send an email to <a href="mailto:legal@ornot.net" className="text-blue-600 dark:text-blue-400 hover:underline">legal@ornot.net</a>.
            </p>
          </PolicySection>

        </div>
      </div>
    </div>
  );
}
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions | OrnotNet - Understand the Rules for Using Our Services',
  description: 'Please read OrnotNet\'s Terms & Conditions of Service carefully before using our services.',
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

export default function TermsPage() {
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
            Terms & Conditions
          </h1>
          <p data-aos="zoom-in" className="mt-6 text-xl text-gray-600 dark:text-gray-300 animate-fade-in-up delay-100">
            Effective Date: {effectiveDate}
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <PolicySection title="1. Acceptance of Terms">
            <p data-aos="zoom-in">
              Welcome to OrnotNet. These Terms & Conditions (Terms) govern your use of the internet services, websites, and other related services (collectively referred to as the Services) provided by OrnotNet (we).
            </p>
            <p data-aos="zoom-in">
              By registering, accessing, or using our Services, you agree to be bound by these Terms and<Link href="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">Privacy Policy</Link> we.
              If you do not agree to these Terms, you should not use our Services.
            </p>
          </PolicySection>

          <PolicySection title="2. Our Services">
            <p data-aos="zoom-in">
              OrnotNet provides high-speed internet access services through a fiber optic network. The speed listed in the packages is an up-to (maximum) speed and may vary depending on several factors, including location, customer devices, and network congestion.
            </p>
            <p data-aos="zoom-in">
              We will make reasonable efforts to provide a stable and uninterrupted service, but we do not guarantee that the service will be free from errors or interruptions at all times (best-effort service).
            </p>
          </PolicySection>

          <PolicySection title="3. User Obligations">
            <PolicySubSection title="Registration Information">
              <p data-aos="zoom-in">
                You agree to provide accurate, complete, and up-to-date information when registering for the Service and to update that information if there are any changes.
              </p>
            </PolicySubSection>

            <PolicySubSection title="Legitimate Use">
              <p data-aos="zoom-in">
                You agree not to use the Services for any purpose that is illegal, fraudulent, or infringes on the rights of third parties. Prohibited activities include, but are not limited to:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li data-aos="zoom-in">Sending spam or unsolicited messages in bulk.</li>
                <li data-aos="zoom-in">Distributing malware, viruses, or other harmful code.</li>
                <li data-aos="zoom-in">Infringing intellectual property rights (for example, illegally downloading/uploading copyrighted material).</li>
                <li data-aos="zoom-in">Engaging in activities that disrupt or damage our network or other networks.</li>
              </ul>
            </PolicySubSection>

            <PolicySubSection title="Account Security">
              <p data-aos="zoom-in">
                You are fully responsible for keeping your account password confidential and for all activities that occur under your account. You must immediately notify us if there is any unauthorized use of your account.
              </p>
            </PolicySubSection>
          </PolicySection>

          <PolicySection title="4. Payment and Billing">
            <PolicySubSection title="Service Fee">
              <p data-aos="zoom-in">
                You agree to pay all fees associated with the Service package you choose according to the applicable rates. Fees will be billed monthly at the beginning of the period (prepaid) or at the end of the period (postpaid) according to the agreement.
              </p>
            </PolicySubSection>

            <PolicySubSection title="Late Payment">
              <p data-aos="zoom-in">
                Bills must be paid on or before the due date indicated. Failure to pay on time may result in late fees, temporary suspension of the Service, or permanent termination of the Service, in accordance with our policy.
              </p>
            </PolicySubSection>
          </PolicySection>

          <PolicySection title="5. Suspension and Termination">
            <p data-aos="zoom-in">
              We have the right, at our sole discretion, to suspend or terminate your Service without prior notice if you violate these Terms, including failure to pay bills.
            </p>
            <p data-aos="zoom-in">
              You may terminate your Service at any time by contacting our customer service, subject to any minimum contract terms (if applicable).
            </p>
          </PolicySection>

          <PolicySection title="6. Limitation of Liability">
            <p data-aos="zoom-in">
              To the extent permitted by law, OrnotNet shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or use, arising from or related to the use of or inability to use the Service.
            </p>
            <p data-aos="zoom-in">
              Our total liability to you for all claims related to the Service will not exceed the amount you paid us for the Service in the last three (3) months.
            </p>
          </PolicySection>

          <PolicySection title="7. Changes to These Terms">
            <p data-aos="zoom-in">
              We may amend these Terms from time to time. If we make material changes, we will notify you via email, customer portal, or by posting a notice on our website at least 30 days before the changes take effect.
            </p>
            <p data-aos="zoom-in">
              By continuing to use the Services after the changes take effect, you are deemed to have accepted the new Terms.
            </p>
          </PolicySection>

          <PolicySection title="8. Applicable Law">
            <p data-aos="zoom-in">
             These terms are governed by and construed in accordance with the laws in force in the Republic of Indonesia.
            </p>
          </PolicySection>

          <PolicySection title="9. About Us">
            <p data-aos="zoom-in">
             If you have any questions about these Terms & Conditions, please contact us through the page <Link href="#contact" className="text-blue-600 dark:text-blue-400 hover:underline">Countact Us</Link> we
              Send Email To <a href="mailto:legal@ornot.net" className="text-blue-600 dark:text-blue-400 hover:underline">legal@ornot.net</a>.
            </p>
          </PolicySection>

        </div>
      </div>
    </div>
  );
}
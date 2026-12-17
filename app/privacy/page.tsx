import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy - BUILD WITH LUCAS',
  description: 'Privacy Policy for BUILD WITH LUCAS. How we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-light-background">
      <Header />

      <main>
        <section className="py-32 bg-deep-navy text-white relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              Privacy Policy
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Your privacy is important to us. This policy explains how we collect and use your information.
            </p>
          </div>
        </section>

        <section className="py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-soft p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-deep-navy mb-8">Last Updated: {new Date().getFullYear()}</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">1. Information We Collect</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We collect information you provide directly to us, including:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 mt-4 space-y-2">
                      <li>Personal information (name, email, phone number, address)</li>
                      <li>Donation information (amount, frequency, payment method)</li>
                      <li>Communication preferences and newsletter subscriptions</li>
                      <li>Volunteer and partnership application information</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">2. How We Use Your Information</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We use your information to:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 mt-4 space-y-2">
                      <li>Process donations and issue receipts</li>
                      <li>Send newsletters and important updates</li>
                      <li>Communicate about your donations or applications</li>
                      <li>Comply with legal and tax obligations</li>
                      <li>Improve our website and services</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">3. Information Sharing</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We do not sell or rent your personal information. We may share information with:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 mt-4 space-y-2">
                      <li>Trusted payment processors (Stripe, Paystack, Flutterwave)</li>
                      <li>Service providers who assist with our operations</li>
                      <li>Legal authorities when required by law</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">4. Data Security</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We implement industry-standard security measures to protect your information, including secure servers, encryption, and access controls. However, no method of transmission over the internet is 100% secure.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">5. Your Rights</h3>
                    <p className="text-slate-600 leading-relaxed">
                      You have the right to:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 mt-4 space-y-2">
                      <li>Access and update your personal information</li>
                      <li>Request deletion of your data</li>
                      <li>Opt out of marketing communications</li>
                      <li>File a complaint with supervisory authorities</li>
                    </ul>
                    <p className="text-slate-600 mt-4">
                      Contact us at <a href="mailto:privacy@buildwithlucas.org" className="text-royal-blue hover:text-gold">privacy@buildwithlucas.org</a>
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">6. Cookies</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We use cookies to enhance your experience. You can control cookies through your browser settings. See our <a href="/cookies" className="text-royal-blue hover:text-gold">Cookie Policy</a> for details.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">7. International Transfers</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Your information may be transferred to and processed in countries outside your own, including Spain, where our headquarters are located. We ensure appropriate safeguards are in place.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">8. Children's Privacy</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Our services are not directed at children under 16. We do not knowingly collect information from children. If we discover we have collected such information, we will delete it promptly.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
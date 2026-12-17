import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms of Service - BUILD WITH LUCAS',
  description: 'Terms of Service for BUILD WITH LUCAS website and donation services.',
};

export default function TermsOfServicePage() {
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
              Terms of Service
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              These terms govern your use of our website and services.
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
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">1. Acceptance of Terms</h3>
                    <p className="text-slate-600 leading-relaxed">
                      By accessing or using the BUILD WITH LUCAS website (buildwithlucas.org) and related services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">2. Donations and Contributions</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Donations made to BUILD WITH LUCAS are voluntary contributions to a charitable organization. All donations are final and non-refundable, except as required by law.
                    </p>
                    <p className="text-slate-600 mt-4">
                      Donations are processed through secure payment providers (Stripe, Paystack, Flutterwave). We do not store your payment information. By making a donation, you authorize us to charge the specified payment method.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">3. Use of Website</h3>
                    <p className="text-slate-600 leading-relaxed">
                      You may browse our website for personal, non-commercial use. You may not:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 mt-4 space-y-2">
                      <li>Copy, reproduce, or distribute content without permission</li>
                      <li>Use automated systems to access content</li>
                      <li>Interfere with website operation</li>
                      <li>Create accounts using false information</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">4. Volunteer Applications</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Volunteer applications are subject to review and background checks where appropriate. Selection is at our sole discretion. Volunteers agree to follow program guidelines and codes of conduct.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">5. Intellectual Property</h3>
                    <p className="text-slate-600 leading-relaxed">
                      All content, logos, and materials on this website are property of BUILD WITH LUCAS or its licensors. The exception is user-generated content in volunteer programs, which remains with the contributor.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">6. Dispute Resolution</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Any disputes arising from these terms shall be resolved through binding arbitration in Valencia, Spain, in accordance with Spanish law. Exception: you may file complaints with consumer protection authorities in your jurisdiction.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">7. Limitation of Liability</h3>
                    <p className="text-slate-600 leading-relaxed">
                      To the maximum extent permitted by law, BUILD WITH LUCAS shall not be liable for indirect, incidental, special, consequential, or punitive damages, or any loss of profits, revenue, data, or business.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">8. Modifications</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We may modify these terms at any time. Changes become effective upon posting. Continued use of the website constitutes acceptance of modified terms.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">9. Contact Information</h3>
                    <p className="text-slate-600 leading-relaxed">
                      For questions about these terms, contact us at:
                    </p>
                    <p className="text-slate-600 mt-2">
                      <a href="mailto:legal@buildwithlucas.org" className="text-royal-blue hover:text-gold">legal@buildwithlucas.org</a>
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
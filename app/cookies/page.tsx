import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Cookie Policy - BUILD WITH LUCAS',
  description: 'Our Cookie Policy explains how we use cookies and similar technologies.',
};

export default function CookiePolicyPage() {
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
              Cookie Policy
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              How we use cookies and similar technologies on our website.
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
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">What Are Cookies?</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Cookies are small text files stored on your device when you visit websites. They help websites remember information about your visit, like your language preference or login status. We also use similar technologies like web beacons, pixels, and local storage.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Cookies We Use</h3>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold text-deep-navy mb-2">Essential Cookies</h4>
                        <p className="text-slate-600">
                          These cookies are necessary for the website to function properly. They enable core functionalities like security, network connectivity, and accessibility settings.
                        </p>
                        <ul className="list-disc list-inside text-slate-600 text-sm mt-2">
                          <li>Authentication tokens (when logged in to donor portal)</li>
                          <li>Security settings and preferences</li>
                          <li>Load balancing and session management</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-deep-navy mb-2">Performance Cookies</h4>
                        <p className="text-slate-600">
                          These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.
                        </p>
                        <ul className="list-disc list-inside text-slate-600 text-sm mt-2">
                          <li>Page load times and error rates</li>
                          <li>Popular content and navigation paths</li>
                          <li>Device and browser information</li>
                        </ul>
                        <p className="text-slate-500 text-sm mt-2">
                          We use Google Analytics and similar analytics services for these purposes.
                        </p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-deep-navy mb-2">Functional Cookies</h4>
                        <p className="text-slate-600">
                          These cookies enable enhanced functionality and personalization. They may be set by us or by third-party providers whose services we've added to our pages.
                        </p>
                        <ul className="list-disc list-inside text-slate-600 text-sm mt-2">
                          <li>Language preferences</li>
                          <li>Regional currency and date format settings</li>
                          <li>Video and media player preferences</li>
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-deep-navy mb-2">Targeting Cookies</h4>
                        <p className="text-slate-600">
                          These cookies may be set through our site by our advertising partners to build a profile of your interests.
                        </p>
                        <ul className="list-disc list-inside text-slate-600 text-sm mt-2">
                          <li>Content relevance and advertising</li>
                          <li>Social media sharing buttons</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Google Analytics</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We use Google Analytics to analyze website usage. Google Analytics sets cookies to collect information about your use of our website. Google may transfer this information to its own servers and may use it for its own purposes.
                    </p>
                    <p className="text-slate-600 mt-4">
                      You can opt out of Google Analytics tracking by installing the <a href="https://tools.google.com/dlpage/gaoptout" className="text-royal-blue hover:text-gold">Google Analytics Opt-out Browser Add-on</a>.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Managing Cookies</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Most web browsers allow you to control cookies through their settings. You can:
                    </p>
                    <ul className="list-disc list-inside text-slate-600 mt-4 space-y-2">
                      <li>View and delete cookies stored on your device</li>
                      <li>Block all cookies or only third-party cookies</li>
                      <li>Block cookies from specific websites</li>
                      <li>Set notifications when cookies are being set</li>
                    </ul>
                    <p className="text-slate-600 mt-4">
                      For more information about cookie management for specific browsers, visit:
                    </p>
                    <div className="mt-4 space-y-2">
                      <a href="https://support.google.com/chrome/answer/95647" className="text-royal-blue hover:text-gold">Chrome</a>
                      <span className="text-slate-500"> | </span>
                      <a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" className="text-royal-blue hover:text-gold">Firefox</a>
                      <span className="text-slate-500"> | </span>
                      <a href="https://support.apple.com/en-us/HT201265" className="text-royal-blue hover:text-gold">Safari</a>
                      <span className="text-slate-500"> | </span>
                      <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-9270-40a9362c1c54" className="text-royal-blue hover:text-gold">Edge</a>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Do Not Track Signals</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Our website does not currently respond to DNT signals. DNT is a browser preference that asks websites not to track your online activity. We use cookies to improve your experience, not to track you across other websites.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Cookie Consent</h3>
                    <p className="text-slate-600 leading-relaxed">
                      When you first visit our website, you will see a cookie consent banner. By clicking "Accept All" or continuing to use our site, you consent to our use of cookies as described in this policy. You may withdraw consent at any time by changing your preferences.
                    </p>
                    <p className="text-slate-600 mt-4">
                      To update your preferences, click the "Cookie Settings" link in the footer at any time.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Changes to This Policy</h3>
                    <p className="text-slate-600 leading-relaxed">
                      We may update our Cookie Policy from time to time. Any changes will be posted on this page with an updated "Last Updated" date. We encourage you to review this policy periodically.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Contact Us</h3>
                    <p className="text-slate-600 leading-relaxed">
                      If you have questions about our use of cookies, please contact us at:
                    </p>
                    <p className="text-slate-600 mt-2">
                      <a href="mailto:cookies@buildwithlucas.org" className="text-royal-blue hover:text-gold">cookies@buildwithlucas.org</a>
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
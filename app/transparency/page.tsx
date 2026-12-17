import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Financial Transparency - BUILD WITH LUCAS',
  description: 'Our financial transparency report showing how donations are used to build hope and change lives.',
};

export default function TransparencyPage() {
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
              Financial Transparency
            </h1>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              Open reports on how we use your donations to create sustainable impact worldwide.
            </p>
          </div>
        </section>

        <section className="py-32">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-soft p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-deep-navy mb-8">Accountability Through Transparency</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Our Commitment to Accountability</h3>
                    <p className="text-slate-600 leading-relaxed">
                      At BUILD WITH LUCAS, we believe that transparency is fundamental to trust. Every year, we publish detailed financial reports audited by independent professionals. These reports show exactly how your donations are transformed into life-changing impact across our programmes.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Financial Summary</h3>
                    <div className="bg-light-section rounded-2xl p-8 mb-6">
                      <div className="grid md:grid-cols-3 gap-6 text-center">
                        <div>
                          <p className="text-4xl font-bold text-gold mb-2">92%</p>
                          <p className="text-slate-600 font-medium">Program Expenditure</p>
                          <p className="text-sm text-slate-500">Directly funding our humanitarian work</p>
                        </div>
                        <div>
                          <p className="text-4xl font-bold text-royal-blue mb-2">5%</p>
                          <p className="text-slate-600 font-medium">Fundraising Costs</p>
                          <p className="text-sm text-slate-500">Minimally efficient campaigns and donations</p>
                        </div>
                        <div>
                          <p className="text-4xl font-bold text-humanitarian-green mb-2">3%</p>
                          <p className="text-slate-600 font-medium">Administration</p>
                          <p className="text-sm text-slate-500">Overhead costs to support operations</p>
                        </div>
                      </div>
                    </div>
                    <p className="text-slate-600">
                      These figures exceed the 80% program expenditure benchmark commonly used by humanitarian organizations. We maintain minimal overhead costs to maximize your donation's impact.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Annual Impact Reports</h3>
                    <p className="text-slate-600 leading-relaxed mb-6">
                      Download our latest annual reports detailing program outcomes and financial results:
                    </p>
                    <div className="space-y-4">
                      <div className="border border-light-section rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h4 className="text-lg font-bold text-deep-navy">Annual Report 2024</h4>
                            <p className="text-slate-500 text-sm">Published: January 2025 • 84 pages</p>
                          </div>
                          <div className="text-royal-blue hover:text-gold cursor-pointer font-medium">
                            Download PDF
                          </div>
                        </div>
                        <div className="w-full h-2 bg-gold" />
                      </div>

                      <div className="border border-light-section rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h4 className="text-lg font-bold text-deep-navy">Annual Report 2023</h4>
                            <p className="text-slate-500 text-sm">Published: January 2024 • 78 pages</p>
                          </div>
                          <div className="text-royal-blue hover:text-gold cursor-pointer font-medium">
                            Download PDF
                          </div>
                        </div>
                        <div className="w-full h-2 bg-gold" />
                      </div>

                      <div className="border border-light-section rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h4 className="text-lg font-bold text-deep-navy">Annual Report 2022</h4>
                            <p className="text-slate-500 text-sm">Published: January 2023 • 72 pages</p>
                          </div>
                          <div className="text-royal-blue hover:text-gold cursor-pointer font-medium">
                            Download PDF
                          </div>
                        </div>
                        <div className="w-full h-2 bg-gold" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Tax Information</h3>
                    <p className="text-slate-600 leading-relaxed">
                      BUILD WITH LUCAS is registered as a charitable organization in Spain. Donations may be tax-deductible to the extent allowed by law in your jurisdiction.
                    </p>
                    <div className="bg-light-section rounded-xl p-6 mt-4">
                      <p className="text-slate-600">Registration pending legal confirmation in Spain • HQ: Valencia, Spain</p>
                      <p className="text-slate-600 text-sm mt-2">Our official registration and compliance documents will be available upon confirmation.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Program Expenditure by Region</h3>
                    <div className="bg-light-section rounded-xl p-6">
                      <div className="grid md:grid-cols-3 gap-6">
                        <div>
                          <h4 className="text-deep-navy font-medium mb-2">Africa</h4>
                          <p className="text-3xl font-bold text-gold mb-2">42%</p>
                          <p className="text-slate-500 text-sm">Kenya, Nigeria, Uganda, Tanzania</p>
                        </div>
                        <div>
                          <h4 className="text-deep-navy font-medium mb-2">Europe</h4>
                          <p className="text-3xl font-bold text-royal-blue mb-2">28%</p>
                          <p className="text-slate-500 text-sm">Spain, France, Romania</p>
                        </div>
                        <div>
                          <h4 className="text-deep-navy font-medium mb-2">Asia & Americas</h4>
                          <p className="text-3xl font-bold text-humanitarian-green mb-2">30%</p>
                          <p className="text-slate-500 text-sm">India, Brazil</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Annual Results Snapshot</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-light-section rounded-xl p-6">
                        <h4 className="text-deep-navy font-medium mb-4">2024 Key Results</h4>
                        <ul className="space-y-3 text-slate-600">
                          <li>• 12,500 children received daily meals through Feeding Hope programme</li>
                          <li>• 8 new schools built through Education for All initiative</li>
                          <li>• 4 healthcare facilities supported in rural communities</li>
                          <li>• 1,200 adults trained in vocational skills</li>
                          <li>• 500 solar panels installed for renewable energy</li>
                        </ul>
                      </div>
                      <div className="bg-light-section rounded-xl p-6">
                        <h4 className="text-deep-navy font-medium mb-4">Donor Impact</h4>
                        <ul className="space-y-3 text-slate-600">
                          <li>• $2.8M raised from 14,200 donors worldwide</li>
                          <li>• Average donation: $197</li>
                          <li>• 98% donor satisfaction rating</li>
                          <li>• 3 new country operations launched</li>
                          <li>• 156 volunteer projects completed</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Auditor Information</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Our financial statements are audited annually by independent certified public accountants. For auditor independence statements and audit reports, please contact our finance department.
                    </p>
                    <p className="text-slate-600 mt-4">
                      <strong>Auditing Firm:</strong> Global Charity Auditors Ltd.<br />
                      <strong>Audit Period:</strong> Calendar Year 2024<br />
                      <strong>Audit Type:</strong> Full Financial Statement Audit
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-deep-navy mb-4">Contact Our Finance Team</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Questions about our financial reports or transparency policies should be directed to our finance team:
                    </p>
                    <div className="mt-4">
                      <p className="text-slate-600">
                        <strong>Email:</strong> <a href="mailto:buildwithlucasngo@outlook.com" className="text-royal-blue hover:text-gold">buildwithlucasngo@outlook.com</a>
                      </p>
                      <p className="text-slate-600">
                        <strong>Address:</strong> Valencia, Spain (HQ location)
                      </p>
                    </div>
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
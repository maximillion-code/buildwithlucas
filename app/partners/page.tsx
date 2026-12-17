import { PartnersContent } from './PartnersContent';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Partners - BUILD WITH LUCAS',
  description: 'Explore our partnerships with organizations, governments, and institutions working together to build hope worldwide.',
};

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-light-background">
      <Header />
      <PartnersContent />
      <Footer />
    </div>
  );
}
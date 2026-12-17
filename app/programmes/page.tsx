import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ProgrammesContent } from './ProgrammesContent';

export const metadata = {
  title: 'Our Programmes - BUILD WITH LUCAS',
  description: 'Explore our 5 core humanitarian programmes that make sustainable impact worldwide.',
};

export default function ProgrammesPage() {
  return (
    <div className="min-h-screen bg-light-background">
      <Header />
      <ProgrammesContent />
      <Footer />
    </div>
  );
}
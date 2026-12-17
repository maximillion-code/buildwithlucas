import { AboutContent } from './AboutContent';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us - BUILD WITH LUCAS',
  description: 'Learn about BUILD WITH LUCAS, our mission, founding story, and the team behind our humanitarian work.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-light-background">
      <Header />
      <AboutContent />
      <Footer />
    </div>
  );
}
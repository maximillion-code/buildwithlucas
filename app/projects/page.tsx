import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ProjectsContent } from './ProjectsContent';

export const metadata = {
  title: 'Projects - BUILD WITH LUCAS',
  description: 'Explore our ongoing and completed humanitarian projects around the world.',
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-light-background">
      <Header />
      <ProjectsContent />
      <Footer />
    </div>
  );
}
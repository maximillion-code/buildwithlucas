import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectHero } from './ProjectHero';
import { ProjectSidebar } from './ProjectSidebar';
import { ProjectOverview } from './ProjectOverview';
import { ProjectImpactMetrics } from './ProjectImpactMetrics';
import { ProjectGallery } from './ProjectGallery';
import { ProjectCTABanner } from './ProjectCTABanner';
import { ProjectNewsletter } from './ProjectNewsletter';

interface Project {
  slug: string;
  title: string;
  location: string;
  description: string;
  fullDescription: string;
  impact: string;
  status: 'active' | 'completed' | 'planning';
  startDate: string;
  category: string[];
  partners: string[];
  image: string;
  color: string;
  bgGradient: string;
  accent: string;
}

const projects: Record<string, Project> = {
  'feeding-hope-kenya': {
    slug: 'feeding-hope-kenya',
    title: 'Feeding Hope - Kenya',
    location: 'Kenya',
    description: 'Providing daily meals to over 5,000 children in rural Kenyan communities',
    fullDescription: `The Feeding Hope program has been transforming lives in rural Kenya since 2023. Through partnerships with local communities and schools, we provide daily nutritious meals to over 5,000 children. Our model includes building 8 community kitchens, training 45 local volunteers, and installing water wells in 12 villages serving 2,800 families.`,
    impact: '5,000+ children fed daily • 8 community kitchens built • 12 water wells installed • 2,800 families with clean water',
    status: 'active',
    startDate: '2023',
    category: ['Food Security', 'Clean Water', 'Nutrition'],
    partners: ['UNICEF Kenya', 'Local Community Leaders'],
    image: '/images/clean/hero-feeding.jpg',
    color: 'bg-green-600',
    accent: 'text-green-400',
    bgGradient: 'from-green-600 to-green-800',
  },
  'education-hub-valencia': {
    slug: 'education-hub-valencia',
    title: 'Education Hub - Valencia',
    location: 'Spain',
    description: 'A community learning center providing education and skills training for 300+ youth annually',
    fullDescription: `Our Education Hub in Valencia serves as a beacon of opportunity for young people in the community. Opened in 2024, the center features computer labs, vocational workshop spaces, and mentorship programs connecting local students with university volunteers. Our focus is on digital literacy, entrepreneurship, and sustainable development goals.`,
    impact: '300+ youth trained annually • 12 mentors connected • 5 vocational programs • 2 computer labs',
    status: 'active',
    startDate: '2024',
    category: ['Education', 'Technology', 'Vocational Training'],
    partners: ['University of Valencia', 'Local Government'],
    image: '/images/clean/education.jpg',
    color: 'bg-red-600',
    accent: 'text-red-400',
    bgGradient: 'from-red-600 to-red-800',
  },
  'solar-schools-india': {
    slug: 'solar-schools-india',
    title: 'Solar Schools Initiative',
    location: 'India',
    description: 'Installing solar power systems at 12 schools across rural India',
    fullDescription: `The Solar Schools Initiative addresses the critical need for reliable electricity in rural Indian schools. Working with local governments and communities, we install solar power systems that provide clean electricity for classrooms, computer labs, and community spaces. We also train local technicians to maintain systems for long-term sustainability.`,
    impact: '12 schools electrified • 48 solar panels installed • 200+ students reached • 15 technicians trained',
    status: 'active',
    startDate: '2024',
    category: ['Renewable Energy', 'Education', 'Sustainability'],
    partners: ['Indian Ministry of Education', 'GIZ Germany'],
    image: '/images/clean/feeding2.jpg',
    color: 'bg-yellow-600',
    accent: 'text-yellow-400',
    bgGradient: 'from-yellow-600 to-yellow-800',
  }
};

export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({ slug }));
}

export const metadata = {
  title: 'Project Details - BUILD WITH LUCAS',
  description: 'Learn about our humanitarian projects around the world.',
};

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects[params.slug];

  if (!project) {
    notFound();
  }

  const impactItems = project.impact.split(' • ');

  return (
    <div className="min-h-screen bg-light-background">
      <Header />

      <main>
        <ProjectHero project={project} impactItems={impactItems} />
        <ProjectSidebar project={project} impactItems={impactItems} />
        <ProjectOverview fullDescription={project.fullDescription} />
        <ProjectImpactMetrics impactItems={impactItems} accent={project.accent} />
        <ProjectGallery project={project} />
        <ProjectCTABanner />
        <ProjectNewsletter />
      </main>

      <Footer />
    </div>
  );
}
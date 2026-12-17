import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ProgrammeHero } from './ProgrammeHero';
import { ProgrammeStats } from './ProgrammeStats';
import { ProgrammeOverview } from './ProgrammeOverview';
import { ProgrammeProjects } from './ProgrammeProjects';
import { ProgrammeCTA } from './ProgrammeCTA';
import { ProgrammeNewsletter } from './ProgrammeNewsletter';

const programmeData = {
  'feeding-hope': {
    title: 'Feeding Hope',
    description: 'Providing nutritious meals and clean water to children and families in need across our operational areas.',
    icon: 'Globe',
    heroImage: '/images/clean/hero-feeding.jpg',
    stats: [
      { value: '1.2M', label: 'Meals Provided Monthly' },
      { value: '850', label: 'Water Systems Installed' },
      { value: '15', label: 'Communities Reached' },
    ],
    projects: [
      {
        name: 'Kenya Food Security Initiative',
        location: 'Kisumu, Kenya',
        description: 'Drought-resistant school gardens and meal programs for 12 schools.',
        image: '/images/clean/hero-feeding.jpg',
      },
      {
        name: 'Nigeria Emergency Relief',
        location: 'Northern Nigeria',
        description: 'Emergency food distribution for families affected by seasonal flooding.',
        image: '/images/clean/feeding2.jpg',
      },
    ],
    color: 'bg-green-600',
    accent: 'text-green-400',
    bgGradient: 'from-green-600 to-green-800',
  },
  'education-for-all': {
    title: 'Education for All',
    description: 'Building schools, training teachers, and providing educational resources to empower the next generation.',
    icon: 'BookOpen',
    heroImage: '/images/clean/education.jpg',
    stats: [
      { value: '45', label: 'Schools Built' },
      { value: '2,300', label: 'Teachers Trained' },
      { value: '150,000', label: 'Students Educated' },
    ],
    projects: [
      {
        name: 'Rural Schools Project',
        location: 'Northern Nigeria',
        description: 'Construction of 8 new primary schools in remote communities.',
        image: '/images/clean/education.jpg',
      },
      {
        name: 'Digital Literacy Program',
        location: 'Valencia, Spain',
        description: 'ICT labs and coding workshops for refugee youth.',
        image: '/images/clean/feeding2.jpg',
      },
    ],
    color: 'bg-red-600',
    accent: 'text-red-400',
    bgGradient: 'from-red-600 to-red-800',
  },
  'healthcare-for-humanity': {
    title: 'Healthcare for Humanity',
    description: 'Supporting local healthcare facilities with equipment, training, and essential medical supplies.',
    icon: 'Stethoscope',
    heroImage: '/images/clean/healthcare2.jpg',
    stats: [
      { value: '32', label: 'Health Clinics Supported' },
      { value: '50K+', label: 'Patients Treated' },
      { value: '120', label: 'Health Workers Trained' },
    ],
    projects: [
      {
        name: 'Maternal Health Initiative',
        location: 'Kisumu, Kenya',
        description: 'Training midwives and equipping maternity wards in rural clinics.',
        image: '/images/clean/healthcare2.jpg',
      },
      {
        name: 'Mobile Health Units',
        location: 'Northern Nigeria',
        description: 'Deployed mobile clinics reaching underserved communities.',
        image: '/images/clean/about-feeding.jpg',
      },
    ],
    color: 'bg-blue-600',
    accent: 'text-blue-400',
    bgGradient: 'from-blue-600 to-blue-800',
  },
  'stronger-communities': {
    title: 'Stronger Communities',
    description: 'Strengthening local economies through sustainable development projects and skills training.',
    icon: 'Home',
    heroImage: '/images/clean/volunteers.jpg',
    stats: [
      { value: '850', label: 'People Trained' },
      { value: '120', label: 'Microloans Granted' },
      { value: '15', label: 'Community Centers' },
    ],
    projects: [
      {
        name: 'Vocational Training Center',
        location: 'Valencia, Spain',
        description: 'Skills training for refugees in construction and hospitality.',
        image: '/images/clean/volunteers.jpg',
      },
      {
        name: 'Women\'s Cooperative',
        location: 'Northern Nigeria',
        description: 'Supporting women-led income generation projects.',
        image: '/images/clean/education.jpg',
      },
    ],
    color: 'bg-purple-600',
    accent: 'text-purple-400',
    bgGradient: 'from-purple-600 to-purple-800',
  },
  'sustainable-tomorrow': {
    title: 'A Sustainable Tomorrow',
    description: 'Environmental projects promoting sustainable agriculture and renewable energy solutions.',
    icon: 'Sprout',
    heroImage: '/images/clean/feeding2.jpg',
    stats: [
      { value: '40', label: 'Solar Systems Installed' },
      { value: '200', label: 'Hectares Restored' },
      { value: '15', label: 'Communities Trained' },
    ],
    projects: [
      {
        name: 'Solar Power Initiative',
        location: 'Northern Spain',
        description: 'Installing solar panels in rural communities without electricity.',
        image: '/images/clean/feeding2.jpg',
      },
      {
        name: 'Agroforestry Project',
        location: 'Kenya',
        description: 'Training farmers in climate-resilient agriculture techniques.',
        image: '/images/clean/about-feeding.jpg',
      },
    ],
    color: 'bg-yellow-600',
    accent: 'text-yellow-400',
    bgGradient: 'from-yellow-600 to-yellow-800',
  },
};

export async function generateStaticParams() {
  return Object.keys(programmeData).map((slug) => ({ slug }));
}

export const metadata = {
  title: 'Programme Details - BUILD WITH LUCAS',
  description: 'Learn about our humanitarian programmes and supported communities.',
};

export default function ProgrammeDetailPage({ params }: { params: { slug: string } }) {
  const programme = programmeData[params.slug as keyof typeof programmeData];

  if (!programme) {
    return (
      <div className="min-h-screen bg-light-background">
        <Header />
        <main className="container mx-auto px-4 py-32">
          <h1 className="text-4xl font-bold text-deep-navy">Programme Not Found</h1>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-background">
      <Header />

      <main>
        <ProgrammeHero
          programme={programme}
          icon={programme.icon}
        />
        <ProgrammeStats
          stats={programme.stats}
          color={programme.color}
        />
        <ProgrammeOverview
          description={programme.description}
        />
        <ProgrammeProjects
          projects={programme.projects}
          color={programme.color}
        />
        <ProgrammeCTA
          programmeTitle={programme.title}
        />
        <ProgrammeNewsletter />
      </main>

      <Footer />
    </div>
  );
}
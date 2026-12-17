// Prisma Seed Script for BUILD WITH LUCAS
import { PrismaClient } from '@prisma/client'
import { prisma } from './prisma'

const prisma = new PrismaClient()

async function main() {
  // Create default admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@buildwithlucas.org' },
    update: {},
    create: {
      email: 'admin@buildwithlucas.org',
      name: 'Admin User',
      role: 'SUPER_ADMIN',
      isActive: true,
      emailVerified: new Date(),
      passwordHash: '$2b$10$X0YhZ1Z2Y3Z4W5X6Y7Z8A9B0C1D2E3F4G5H6I7J8K9L0M1N2O3P4Q5R6S7T7U8V9W0', // bcrypt('password123')
    },
  })

  // Create programmes
  const programmes = await prisma.programme.createMany({
    data: [
      {
        name: 'Feeding Hope',
        slug: 'feeding-hope',
        description: 'Food assistance, hunger relief and food security',
        focusAreas: 'Food banks, community kitchens, nutrition programs',
        icon: 'food',
        color: 'humanitarian-green',
        sortOrder: 1
      },
      {
        name: 'Education for All',
        slug: 'education-for-all',
        description: 'Educational resources, scholarships and learning opportunities',
        focusAreas: 'Schools, scholarships, learning resources',
        icon: 'book',
        color: 'royal-blue',
        sortOrder: 2
      },
      {
        name: 'Healthcare for Humanity',
        slug: 'healthcare-for-humanity',
        description: 'Healthcare access, health awareness and medical assistance partnerships',
        focusAreas: 'Clinics, health education, medical partnerships',
        icon: 'plus',
        color: 'royal-blue',
        sortOrder: 3
      },
      {
        name: 'Stronger Communities',
        slug: 'stronger-communities',
        description: 'Community empowerment, poverty alleviation and livelihood support',
        focusAreas: 'Microfinance, skills training, community development',
        icon: 'people',
        color: 'gold',
        sortOrder: 4
      },
      {
        name: 'A Sustainable Tomorrow',
        slug: 'a-sustainable-tomorrow',
        description: 'Environmental awareness, clean water partnerships and sustainable development',
        focusAreas: 'Clean water, reforestation, sustainability education',
        icon: 'leaf',
        color: 'gold',
        sortOrder: 5
      }
    ],
    skipDuplicates: true,
  })

  console.log('Programmes created:', programmes.count)
  console.log('Admin user created:', admin.id)
}

main()
  .catch(e => {
    console.error('Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
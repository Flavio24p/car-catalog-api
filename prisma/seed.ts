
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { seedVolkswagen } from './seeds/volkswagen';
import { seedToyota } from './seeds/toyota';
import { seedAudi } from './seeds/audi';
import { seedBMW } from './seeds/bmw';
import { seedMercedes } from './seeds/mercedes';
import { seedPorsche } from './seeds/porsche';
import { seedVolvo } from './seeds/volvo';
import { seedFord } from './seeds/ford';
import { seedSkoda } from './seeds/skoda';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

const connectionString = `${process.env.DATABASE_URL}`;

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Start seeding ...');

  try {
    await seedVolkswagen(prisma);
    await seedToyota(prisma);
    await seedAudi(prisma);
    await seedBMW(prisma);
    await seedMercedes(prisma);
    await seedPorsche(prisma);
    await seedVolvo(prisma);
    await seedFord(prisma);
    await seedSkoda(prisma);
  } catch (e) {
    console.error('Error during seeding:', e);
    process.exit(1);
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

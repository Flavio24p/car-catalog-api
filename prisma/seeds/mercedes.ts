import { PrismaClient, BodyType, FuelType, TransmissionType, Drivetrain } from '@prisma/client';
import { mercedesData } from './data/mercedes';

export async function seedMercedes(prisma: PrismaClient) {
  console.log('Seeding Mercedes-Benz...');

  // 1. Ensure Make exists
  const make = await prisma.make.upsert({
    where: { slug: 'mercedes-benz' },
    update: {},
    create: {
      name: 'Mercedes-Benz',
      slug: 'mercedes-benz',
      country: 'Germany',
    },
  });

  console.log(`  Make: ${make.name}`);

  for (const modelData of mercedesData.models) {
    // 2. Ensure Model exists
    const model = await prisma.model.upsert({
      where: {
        makeId_slug: {
          makeId: make.id,
          slug: modelData.slug,
        },
      },
      update: {},
      create: {
        makeId: make.id,
        name: modelData.name,
        slug: modelData.slug,
      },
    });

    console.log(`    Model: ${model.name}`);

    for (const genData of modelData.generations) {
      // 3. Create Generation
      let generation = await prisma.generation.findFirst({
        where: {
          modelId: model.id,
          name: genData.name,
        },
      });

      if (!generation) {
        const genSlug = (genData.code || genData.name).toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-');
        generation = await prisma.generation.create({
          data: {
            modelId: model.id,
            name: genData.name,
            slug: genSlug,
            code: genData.code,
            yearStart: genData.yearStart,
            yearEnd: genData.yearEnd,
          },
        });
      }

      console.log(`      Generation: ${generation.name} (${generation.yearStart}-${generation.yearEnd || 'Now'})`);

      for (const trimData of genData.trims) {
        // 4. Create/Upsert Trim
        const trimSlug = `${modelData.slug}-${genData.code || genData.name}-${trimData.slug}`
          .toLowerCase()
          .replace(/[^a-z0-9-]/g, '-')
          .replace(/-+/g, '-');

        const trim = await prisma.trim.upsert({
            where: {
                modelId_slug: {
                    modelId: model.id,
                    slug: trimSlug
                }
            },
            update: {
                generationId: generation.id,
                yearStart: trimData.yearStart,
                yearEnd: trimData.yearEnd,
            },
            create: {
                makeId: make.id,
                modelId: model.id,
                generationId: generation.id,
                name: trimData.name,
                slug: trimSlug,
                bodyType: trimData.bodyType as BodyType,
                yearStart: trimData.yearStart,
                yearEnd: trimData.yearEnd,
                market: 'GLOBAL', 
            }
        });

        // 5. Link Powertrain
        if (trimData.powertrain) {
            const pt = await prisma.powertrain.create({
                data: {
                    fuelType: trimData.powertrain.fuelType as FuelType,
                    engineCode: trimData.powertrain.engineCode,
                    displacementCc: trimData.powertrain.displacementCc,
                    powerHp: trimData.powertrain.powerHp,
                    transmissionType: trimData.powertrain.transmissionType as TransmissionType,
                    drivetrain: trimData.powertrain.drivetrain as Drivetrain,
                    isElectric: trimData.powertrain.isElectric || false,
                }
            });

            await prisma.trimPowertrain.create({
                data: {
                    trimId: trim.id,
                    powertrainId: pt.id,
                    isPrimary: true
                }
            }).catch(() => {});
        }
      }
    }
  }
}

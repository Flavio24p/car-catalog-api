
import { PrismaClient, BodyType, FuelType, TransmissionType, Drivetrain } from '@prisma/client';
import { volkswagenData } from './data/volkswagen';

export async function seedVolkswagen(prisma: PrismaClient) {
  console.log('Seeding Volkswagen...');

  // 1. Ensure Make exists
  const make = await prisma.make.upsert({
    where: { slug: 'volkswagen' },
    update: {},
    create: {
      name: 'Volkswagen',
      slug: 'volkswagen',
      country: 'Germany',
    },
  });

  console.log(`  Make: ${make.name}`);

  for (const modelData of volkswagenData.models) {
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
      // 3. Create Generation (no unique constraint on just modelId+code, so we use findFirst/create pattern or just create if complex)
      // Ideally we should have a unique constraint or stable ID. For seeding, let's try to find by name/code.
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
        // Uniquess is modelId + slug. We need to ensure slug is unique per model.
        // We'll append generation code to slug if needed to ensure uniqueness if trims have same names across generations?
        // Actually schema says @@unique([modelId, slug]). So slug must be unique per Model.
        // We should construct slug carefully: "golf-mk8-gti" etc.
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
                // Update basic fields if needed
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
                market: 'GLOBAL', // Default
            }
        });

        // 5. Link Powertrain
        // For simplicity in this seed, we'll create a new powertrain for each trim or reuse if we can identify it.
        // Let's create a specific powertrain for this trim config.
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
            }).catch(() => {}); // Maintain idempotency roughly
        }
      }
    }
  }
}

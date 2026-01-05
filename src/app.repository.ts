import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class AppRepository {
  constructor(private prisma: PrismaService) {}

  async getAllMakes() {
    return this.prisma.make.findMany({
      orderBy: [{ priority: 'desc' }, { name: 'asc' }],
    });
  }

  async getModelsByMakeSlug(makeSlug: string) {
    return this.prisma.model.findMany({
      where: {
        make: {
          slug: makeSlug,
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  async getGenerationsByModelSlug(makeSlug: string, modelSlug: string) {
    return this.prisma.generation.findMany({
      where: {
        model: {
          slug: modelSlug,
          make: {
            slug: makeSlug,
          },
        },
      },
      orderBy: { yearStart: 'desc' },
    });
  }

  async getTrimsByGenerationSlug(
    makeSlug: string,
    modelSlug: string,
    generationSlug: string,
  ) {
    return this.prisma.trim.findMany({
      where: {
        generation: {
          slug: generationSlug,
          model: {
            slug: modelSlug,
            make: {
              slug: makeSlug,
            },
          },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  async getTrimBySlug(
    makeSlug: string,
    modelSlug: string,
    generationSlug: string,
    trimSlug: string,
  ) {
    return this.prisma.trim.findFirst({
      where: {
        slug: trimSlug,
        generation: {
          slug: generationSlug,
          model: {
            slug: modelSlug,
            make: {
              slug: makeSlug,
            },
          },
        },
      },
      include: {
        powertrains: {
          include: {
            powertrain: true,
          },
        },
      },
    });
  }
  
  async getMakeBySlug(slug: string) {
    return this.prisma.make.findUnique({
      where: { slug },
    });
  }

  async getModelBySlug(makeSlug: string, modelSlug: string) {
    return this.prisma.model.findFirst({
      where: {
        slug: modelSlug,
        make: {
          slug: makeSlug,
        },
      },
    });
  }

  async getGenerationBySlug(
    makeSlug: string,
    modelSlug: string,
    generationSlug: string,
  ) {
    return this.prisma.generation.findFirst({
      where: {
        slug: generationSlug,
        model: {
          slug: modelSlug,
          make: {
            slug: makeSlug,
          },
        },
      },
    });
  }
}

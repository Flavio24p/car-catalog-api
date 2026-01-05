import { Injectable, NotFoundException } from '@nestjs/common';
import { AppRepository } from './app.repository';

@Injectable()
export class AppService {
  constructor(private readonly appRepository: AppRepository) {}

  async getMakes() {
    return this.appRepository.getAllMakes();
  }

  async getModels(makeSlug: string) {
    const make = await this.appRepository.getMakeBySlug(makeSlug);
    if (!make) {
      throw new NotFoundException(`Make with slug '${makeSlug}' not found`);
    }
    return this.appRepository.getModelsByMakeSlug(makeSlug);
  }

  async getGenerations(makeSlug: string, modelSlug: string) {
    const model = await this.appRepository.getModelBySlug(makeSlug, modelSlug);
    if (!model) {
      throw new NotFoundException(
        `Model with slug '${modelSlug}' not found for make '${makeSlug}'`,
      );
    }

    return this.appRepository.getGenerationsByModelSlug(makeSlug, modelSlug);
  }

  async getTrims(makeSlug: string, modelSlug: string, generationSlug: string) {
    const generation = await this.appRepository.getGenerationBySlug(
      makeSlug,
      modelSlug,
      generationSlug,
    );
    if (!generation) {
      throw new NotFoundException(
        `Generation with slug '${generationSlug}' not found for model '${modelSlug}'`,
      );
    }
    return this.appRepository.getTrimsByGenerationSlug(
      makeSlug,
      modelSlug,
      generationSlug,
    );
  }

  async getTrim(
    makeSlug: string,
    modelSlug: string,
    generationSlug: string,
    trimSlug: string,
  ) {
    const trim = await this.appRepository.getTrimBySlug(
      makeSlug,
      modelSlug,
      generationSlug,
      trimSlug,
    );

    if (!trim) {
      throw new NotFoundException(`Trim with slug '${trimSlug}' not found`);
    }

    return trim;
  }
}

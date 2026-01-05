import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Cars')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('makes')
  @ApiOperation({ summary: 'Get all car makes' })
  @ApiResponse({ status: 200, description: 'List of all car makes' })
  async getMakes() {
    return this.appService.getMakes();
  }

  @Get('makes/:makeSlug/models')
  @ApiOperation({ summary: 'Get models for a specific make' })
  @ApiResponse({ status: 200, description: 'List of models for the given make' })
  async getModels(@Param('makeSlug') makeSlug: string) {
    return this.appService.getModels(makeSlug);
  }

  @Get('makes/:makeSlug/models/:modelSlug/generations')
  @ApiOperation({ summary: 'Get generations for a specific model' })
  @ApiResponse({ status: 200, description: 'List of generations for the given model' })
  async getGenerations(
    @Param('makeSlug') makeSlug: string,
    @Param('modelSlug') modelSlug: string,
  ) {
    return this.appService.getGenerations(makeSlug, modelSlug);
  }

  @Get('makes/:makeSlug/models/:modelSlug/generations/:genSlug/trims')
  @ApiOperation({ summary: 'Get trims for a specific generation' })
  @ApiResponse({ status: 200, description: 'List of trims for the given generation' })
  async getTrims(
    @Param('makeSlug') makeSlug: string,
    @Param('modelSlug') modelSlug: string,
    @Param('genSlug') genSlug: string,
  ) {
    return this.appService.getTrims(makeSlug, modelSlug, genSlug);
  }

  @Get('makes/:makeSlug/models/:modelSlug/generations/:genSlug/trims/:trimSlug')
  @ApiOperation({ summary: 'Get details for a specific trim' })
  @ApiResponse({
    status: 200,
    description: 'Full details of a specific trim including powertrain',
  })
  async getTrim(
    @Param('makeSlug') makeSlug: string,
    @Param('modelSlug') modelSlug: string,
    @Param('genSlug') genSlug: string,
    @Param('trimSlug') trimSlug: string,
  ) {
    return this.appService.getTrim(makeSlug, modelSlug, genSlug, trimSlug);
  }
}

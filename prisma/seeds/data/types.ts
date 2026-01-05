import { BodyType, FuelType, TransmissionType, Drivetrain } from '@prisma/client';

export interface PowertrainData {
  fuelType: FuelType | string;
  powerHp: number;
  transmissionType: TransmissionType | string;
  drivetrain: Drivetrain | string;
  displacementCc?: number;
  isElectric?: boolean;
  engineCode?: string;
}

export interface TrimData {
  name: string;
  slug: string;
  bodyType: BodyType | string;
  yearStart: number;
  yearEnd: number | null;
  powertrain: PowertrainData;
}

export interface GenerationData {
  name: string;
  code: string;
  yearStart: number;
  yearEnd: number | null;
  trims: TrimData[];
}

export interface ModelData {
  name: string;
  slug: string;
  generations: GenerationData[];
}

export interface MakeData {
    models: ModelData[];
}

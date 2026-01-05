import { MakeData } from './types';

export const fordData: MakeData = {
  models: [
    // --- Ka ---
    {
      name: 'Ka',
      slug: 'ka',
      generations: [
        {
          name: 'Mk1',
          code: 'mk1',
          yearStart: 1996,
          yearEnd: 2008,
          trims: [
            { name: '1.3i', slug: '13i', bodyType: 'HATCHBACK', yearStart: 1996, yearEnd: 2008, powertrain: { fuelType: 'PETROL', powerHp: 60, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1299, engineCode: 'Endura-E' } },
            { name: 'SportKa', slug: 'sportka', bodyType: 'HATCHBACK', yearStart: 2003, yearEnd: 2008, powertrain: { fuelType: 'PETROL', powerHp: 95, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1599, engineCode: 'Duratec' } }
          ]
        },
        {
          name: 'Mk2',
          code: 'mk2',
          yearStart: 2008,
          yearEnd: 2016,
          trims: [
            { name: '1.2', slug: '12', bodyType: 'HATCHBACK', yearStart: 2008, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 69, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1242, engineCode: '169A4000' } }
          ]
        },
        {
           name: 'Mk3 (Ka+)',
           code: 'mk3',
           yearStart: 2016,
           yearEnd: 2019,
           trims: [
              { name: '1.2 Ti-VCT', slug: '12-ti-vct', bodyType: 'HATCHBACK', yearStart: 2016, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 85, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1196, engineCode: 'Dragon' } }
           ]
        }
      ]
    },
    // --- Fiesta ---
    {
      name: 'Fiesta',
      slug: 'fiesta',
      generations: [
        {
          name: 'Mk4',
          code: 'mk4',
          yearStart: 1995,
          yearEnd: 2002,
          trims: [
             { name: '1.25 Zetec', slug: '125-zetec', bodyType: 'HATCHBACK', yearStart: 1995, yearEnd: 2002, powertrain: { fuelType: 'PETROL', powerHp: 75, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1242, engineCode: 'Zetec-SE' } }
          ]
        },
        {
          name: 'Mk5',
          code: 'mk5',
          yearStart: 2002,
          yearEnd: 2008,
          trims: [
             { name: 'ST', slug: 'st', bodyType: 'HATCHBACK', yearStart: 2004, yearEnd: 2008, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1999, engineCode: 'Duratec HE' } }
          ]
        },
        {
          name: 'Mk6',
          code: 'mk6',
          yearStart: 2008,
          yearEnd: 2017,
          trims: [
             { name: '1.0 EcoBoost', slug: '10-ecoboost', bodyType: 'HATCHBACK', yearStart: 2012, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 100, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 998, engineCode: 'Fox' } },
             { name: 'ST200', slug: 'st200', bodyType: 'HATCHBACK', yearStart: 2016, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1596, engineCode: 'EcoBoost' } }
          ]
        },
        {
           name: 'Mk7',
           code: 'mk7',
           yearStart: 2017,
           yearEnd: 2023,
           trims: [
              { name: 'ST', slug: 'st', bodyType: 'HATCHBACK', yearStart: 2018, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1497, engineCode: 'Dragon' } }
           ]
        }
      ]
    },
    // --- Focus ---
    {
      name: 'Focus',
      slug: 'focus',
      generations: [
        {
          name: 'Mk1',
          code: 'mk1',
          yearStart: 1998,
          yearEnd: 2004,
          trims: [
             { name: '1.6 Zetec', slug: '16-zetec', bodyType: 'HATCHBACK', yearStart: 1998, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 100, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1596, engineCode: 'Zetec-SE' } },
             { name: 'RS', slug: 'rs', bodyType: 'HATCHBACK', yearStart: 2002, yearEnd: 2003, powertrain: { fuelType: 'PETROL', powerHp: 215, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1988, engineCode: 'Duratec RS' } }
          ]
        },
        {
          name: 'Mk2',
          code: 'mk2',
          yearStart: 2004,
          yearEnd: 2011,
          trims: [
             { name: 'ST', slug: 'st', bodyType: 'HATCHBACK', yearStart: 2005, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 225, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2521, engineCode: 'T5' } },
             { name: 'RS500', slug: 'rs500', bodyType: 'HATCHBACK', yearStart: 2010, yearEnd: 2011, powertrain: { fuelType: 'PETROL', powerHp: 350, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2521, engineCode: 'T5' } }
          ]
        },
        {
          name: 'Mk3',
          code: 'mk3',
          yearStart: 2011,
          yearEnd: 2018,
          trims: [
             { name: 'ST', slug: 'st', bodyType: 'HATCHBACK', yearStart: 2012, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 250, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1999, engineCode: 'EcoBoost' } },
             { name: 'RS', slug: 'rs', bodyType: 'HATCHBACK', yearStart: 2016, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 350, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 2261, engineCode: 'EcoBoost' } }
          ]
        },
        {
           name: 'Mk4',
           code: 'mk4',
           yearStart: 2018,
           yearEnd: null,
           trims: [
              { name: 'ST', slug: 'st', bodyType: 'HATCHBACK', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 280, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2261, engineCode: 'EcoBoost' } }
           ]
        }
      ]
    },
    // --- Mondeo ---
    {
       name: 'Mondeo',
       slug: 'mondeo',
       generations: [
         {
            name: 'Mk2',
            code: 'mk2',
            yearStart: 1996,
            yearEnd: 2000,
            trims: [
               { name: 'ST200', slug: 'st200', bodyType: 'SEDAN', yearStart: 1999, yearEnd: 2000, powertrain: { fuelType: 'PETROL', powerHp: 205, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2544, engineCode: 'Duratec 25' } }
            ]
         },
         {
            name: 'Mk3',
            code: 'mk3',
            yearStart: 2000,
            yearEnd: 2007,
            trims: [
               { name: 'ST220', slug: 'st220', bodyType: 'SEDAN', yearStart: 2002, yearEnd: 2007, powertrain: { fuelType: 'PETROL', powerHp: 226, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2967, engineCode: 'Duratec 30' } }
            ]
         },
         {
            name: 'Mk4',
            code: 'mk4',
            yearStart: 2007,
            yearEnd: 2014,
            trims: [
               { name: '2.5T', slug: '25t', bodyType: 'SEDAN', yearStart: 2007, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 220, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2521, engineCode: 'T5' } }
            ]
         },
         {
            name: 'Mk5',
            code: 'mk5',
            yearStart: 2014,
            yearEnd: 2022,
            trims: [
               { name: 'Hybrid', slug: 'hybrid', bodyType: 'SEDAN', yearStart: 2014, yearEnd: 2022, powertrain: { fuelType: 'HYBRID', powerHp: 187, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1999, engineCode: 'Duratec' } }
            ]
         }
       ]
    },
    // --- Puma ---
    {
       name: 'Puma',
       slug: 'puma',
       generations: [
          {
             name: 'Original',
             code: 'original',
             yearStart: 1997,
             yearEnd: 2002,
             trims: [
                { name: '1.7 VCT', slug: '17-vct', bodyType: 'COUPE', yearStart: 1997, yearEnd: 2002, powertrain: { fuelType: 'PETROL', powerHp: 125, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1679, engineCode: 'Zetec-S' } }
             ]
          },
          {
             name: 'Crossover',
             code: 'crossover',
             yearStart: 2019,
             yearEnd: null,
             trims: [
                { name: 'ST', slug: 'st', bodyType: 'SUV', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1497, engineCode: 'Dragon' } },
                { name: '1.0 EcoBoost mHEV', slug: '10-mhev', bodyType: 'SUV', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 155, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 998, engineCode: 'Fox' } }
             ]
          }
       ]
    },
    // --- Kuga ---
    {
       name: 'Kuga',
       slug: 'kuga',
       generations: [
          {
             name: 'Mk1',
             code: 'mk1',
             yearStart: 2008,
             yearEnd: 2012,
             trims: [
                { name: '2.5T', slug: '25t', bodyType: 'SUV', yearStart: 2008, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2521, engineCode: 'T5' } }
             ]
          },
          {
             name: 'Mk2',
             code: 'mk2',
             yearStart: 2012,
             yearEnd: 2019,
             trims: [
                { name: '2.0 TDCi', slug: '20-tdci', bodyType: 'SUV', yearStart: 2013, yearEnd: 2019, powertrain: { fuelType: 'DIESEL', powerHp: 180, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1997, engineCode: 'Duratorq' } }
             ]
          },
          {
             name: 'Mk3',
             code: 'mk3',
             yearStart: 2019,
             yearEnd: null,
             trims: [
                { name: 'PHEV', slug: 'phev', bodyType: 'SUV', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 225, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 2488, engineCode: 'Duratec' } }
             ]
          }
       ]
    },
    // --- Explorer ---
    {
       name: 'Explorer',
       slug: 'explorer',
       generations: [
          {
             name: 'Gen 6',
             code: 'u625',
             yearStart: 2020,
             yearEnd: null,
             trims: [
                { name: 'PHEV', slug: 'phev', bodyType: 'SUV', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 457, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2956, engineCode: 'EcoBoost V6' } }
             ]
          }
       ]
    },
    // --- Ranger ---
    {
       name: 'Ranger',
       slug: 'ranger',
       generations: [
          {
             name: 'T6',
             code: 't6',
             yearStart: 2011,
             yearEnd: 2022,
             trims: [
                { name: 'Raptor', slug: 'raptor', bodyType: 'PICKUP', yearStart: 2018, yearEnd: 2022, powertrain: { fuelType: 'DIESEL', powerHp: 213, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 1996, engineCode: 'EcoBlue' } }
             ]
          },
          {
             name: 'T6.2',
             code: 't6-2',
             yearStart: 2022,
             yearEnd: null,
             trims: [
                { name: 'Raptor V6', slug: 'raptor-v6', bodyType: 'PICKUP', yearStart: 2022, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 292, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 2956, engineCode: 'EcoBoost' } }
             ]
          }
       ]
    },
    // --- Mustang ---
    {
       name: 'Mustang',
       slug: 'mustang',
       generations: [
          {
             name: 'Gen 6',
             code: 's550',
             yearStart: 2015,
             yearEnd: 2023,
             trims: [
                { name: 'GT 5.0', slug: 'gt-50', bodyType: 'COUPE', yearStart: 2015, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 421, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 4951, engineCode: 'Coyote' } },
                { name: 'Mach 1', slug: 'mach-1', bodyType: 'COUPE', yearStart: 2021, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 460, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 5038, engineCode: 'Coyote' } }
             ]
          },
          {
             name: 'Gen 7',
             code: 's650',
             yearStart: 2024,
             yearEnd: null,
             trims: [
                { name: 'Dark Horse', slug: 'dark-horse', bodyType: 'COUPE', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 500, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 5038, engineCode: 'Coyote' } }
             ]
          }
       ]
    },
    // --- GT ---
    {
       name: 'GT',
       slug: 'gt',
       generations: [
          {
             name: 'Gen 1',
             code: 'gen1',
             yearStart: 2005,
             yearEnd: 2006,
             trims: [
                { name: '5.4 SC', slug: '54-sc', bodyType: 'COUPE', yearStart: 2005, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 558, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 5409, engineCode: 'Modular V8' } }
             ]
          },
           {
             name: 'Gen 2',
             code: 'gen2',
             yearStart: 2016,
             yearEnd: 2022,
             trims: [
                { name: '3.5 V6 TT', slug: '35-v6-tt', bodyType: 'COUPE', yearStart: 2016, yearEnd: 2022, powertrain: { fuelType: 'PETROL', powerHp: 656, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3497, engineCode: 'EcoBoost V6' } }
             ]
          }
       ]
    },
    // --- Mustang Mach-E ---
    {
       name: 'Mustang Mach-E',
       slug: 'mustang-mach-e',
       generations: [
          {
             name: 'Gen 1',
             code: 'cx727',
             yearStart: 2020,
             yearEnd: null,
             trims: [
                { name: 'GT', slug: 'gt', bodyType: 'SUV', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 487, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } },
                { name: 'Extended Range AWD', slug: 'er-awd', bodyType: 'SUV', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 351, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- Explorer EV ---
    {
        name: 'Explorer EV',
        slug: 'explorer-ev',
        generations: [
            {
               name: 'Gen 1',
               code: 'meb',
               yearStart: 2024,
               yearEnd: null,
               trims: [
                   { name: 'Extended Range AWD', slug: 'er-awd', bodyType: 'SUV', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 340, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
               ]
            }
        ]
    }
  ]
};

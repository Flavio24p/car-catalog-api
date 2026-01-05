import { MakeData } from './types';

export const skodaData: MakeData = {
  models: [
    // --- Felicia ---
    {
      name: 'Felicia',
      slug: 'felicia',
      generations: [
        {
          name: 'Typ 791',
          code: 'typ-791',
          yearStart: 1994,
          yearEnd: 2001,
          trims: [
            { name: '1.3 MPI', slug: '13-mpi', bodyType: 'HATCHBACK', yearStart: 1994, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 68, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1289, engineCode: '136M' } },
            { name: '1.6 GLX', slug: '16-glx', bodyType: 'HATCHBACK', yearStart: 1995, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 75, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1598, engineCode: 'AEE' } }
          ]
        }
      ]
    },
    // --- Fabia ---
    {
      name: 'Fabia',
      slug: 'fabia',
      generations: [
        {
          name: 'Mk1',
          code: '6y',
          yearStart: 1999,
          yearEnd: 2007,
          trims: [
             { name: 'vRS', slug: 'vrs', bodyType: 'HATCHBACK', yearStart: 2003, yearEnd: 2007, powertrain: { fuelType: 'DIESEL', powerHp: 130, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1896, engineCode: 'ASZ' } }
          ]
        },
        {
          name: 'Mk2',
          code: '5j',
          yearStart: 2007,
          yearEnd: 2014,
          trims: [
             { name: 'vRS', slug: 'vrs', bodyType: 'HATCHBACK', yearStart: 2010, yearEnd: 2014, powertrain: { fuelType: 'PETROL', powerHp: 180, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1390, engineCode: 'CAVE' } }
          ]
        },
        {
          name: 'Mk3',
          code: 'nj',
          yearStart: 2014,
          yearEnd: 2021,
          trims: [
             { name: '1.0 TSI', slug: '10-tsi', bodyType: 'HATCHBACK', yearStart: 2017, yearEnd: 2021, powertrain: { fuelType: 'PETROL', powerHp: 110, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 999, engineCode: 'DKRC' } }
          ]
        },
        {
           name: 'Mk4',
           code: 'pj',
           yearStart: 2021,
           yearEnd: null,
           trims: [
              { name: '1.5 TSI Monte Carlo', slug: '15-tsi-monte-carlo', bodyType: 'HATCHBACK', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498, engineCode: 'DPCA' } }
           ]
        }
      ]
    },
    // --- Scala ---
    {
       name: 'Scala',
       slug: 'scala',
       generations: [
          {
             name: 'Gen 1',
             code: 'nw1',
             yearStart: 2019,
             yearEnd: null,
             trims: [
                { name: '1.5 TSI', slug: '15-tsi', bodyType: 'HATCHBACK', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498, engineCode: 'DPCA' } }
             ]
          }
       ]
    },
    // --- Citigo ---
    {
       name: 'Citigo',
       slug: 'citigo',
       generations: [
          {
             name: 'Gen 1',
             code: 'nf',
             yearStart: 2011,
             yearEnd: 2020,
             trims: [
                { name: '1.0 MPI', slug: '10-mpi', bodyType: 'HATCHBACK', yearStart: 2011, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 60, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 999, engineCode: 'CHYA' } },
                { name: 'Citigo-e iV', slug: 'citigo-e-iv', bodyType: 'HATCHBACK', yearStart: 2019, yearEnd: 2020, powertrain: { fuelType: 'ELECTRIC', powerHp: 83, transmissionType: 'SINGLE_SPEED', drivetrain: 'FWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- Rapid ---
    {
       name: 'Rapid',
       slug: 'rapid',
       generations: [
          {
             name: 'NH',
             code: 'nh',
             yearStart: 2012,
             yearEnd: 2019,
             trims: [
                { name: '1.4 TSI', slug: '14-tsi', bodyType: 'HATCHBACK', yearStart: 2012, yearEnd: 2015, powertrain: { fuelType: 'PETROL', powerHp: 122, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1390, engineCode: 'CAXA' } }
             ]
          }
       ]
    },
    // --- Octavia ---
    {
      name: 'Octavia',
      slug: 'octavia',
      generations: [
        {
          name: 'Mk1',
          code: '1u',
          yearStart: 1996,
          yearEnd: 2010,
          trims: [
             { name: 'vRS', slug: 'vrs', bodyType: 'SEDAN', yearStart: 2001, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 180, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1781, engineCode: 'AUQ' } }
          ]
        },
        {
          name: 'Mk2',
          code: '1z',
          yearStart: 2004,
          yearEnd: 2013,
          trims: [
             { name: 'vRS TSI', slug: 'vrs-tsi', bodyType: 'WAGON', yearStart: 2009, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984, engineCode: 'CCZA' } },
             { name: 'vRS TDI', slug: 'vrs-tdi', bodyType: 'WAGON', yearStart: 2006, yearEnd: 2013, powertrain: { fuelType: 'DIESEL', powerHp: 170, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1968, engineCode: 'BMN' } }
          ]
        },
        {
          name: 'Mk3',
          code: '5e',
          yearStart: 2012,
          yearEnd: 2020,
          trims: [
             { name: 'vRS 245', slug: 'vrs-245', bodyType: 'WAGON', yearStart: 2017, yearEnd: 2020, powertrain: { fuelType: 'PETROL', powerHp: 245, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984, engineCode: 'DLBA' } }
          ]
        },
        {
           name: 'Mk4',
           code: 'nx',
           yearStart: 2019,
           yearEnd: null,
           trims: [
              { name: 'vRS iV', slug: 'vrs-iv', bodyType: 'WAGON', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 245, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1395, engineCode: 'DGEA' } },
              { name: 'vRS TSI', slug: 'vrs-tsi', bodyType: 'WAGON', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 245, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984, engineCode: 'DNPA' } }
           ]
        }
      ]
    },
    // --- Superb ---
    {
       name: 'Superb',
       slug: 'superb',
       generations: [
          {
             name: 'Mk1',
             code: '3u',
             yearStart: 2001,
             yearEnd: 2008,
             trims: [
                { name: '2.8 V6', slug: '28-v6', bodyType: 'SEDAN', yearStart: 2001, yearEnd: 2008, powertrain: { fuelType: 'PETROL', powerHp: 193, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2771, engineCode: 'AMX' } }
             ]
          },
          {
             name: 'Mk2',
             code: '3t',
             yearStart: 2008,
             yearEnd: 2015,
             trims: [
                { name: '3.6 V6 FSI 4x4', slug: '36-v6-fsi-4x4', bodyType: 'WAGON', yearStart: 2008, yearEnd: 2015, powertrain: { fuelType: 'PETROL', powerHp: 260, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 3597, engineCode: 'CDVA' } }
             ]
          },
          {
             name: 'Mk3',
             code: '3v',
             yearStart: 2015,
             yearEnd: 2024,
             trims: [
                { name: '2.0 TSI 4x4 SportLine', slug: '20-tsi-4x4-sportline', bodyType: 'WAGON', yearStart: 2015, yearEnd: 2024, powertrain: { fuelType: 'PETROL', powerHp: 280, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984, engineCode: 'CJXA' } },
                { name: 'iV', slug: 'iv', bodyType: 'WAGON', yearStart: 2019, yearEnd: 2024, powertrain: { fuelType: 'PHEV', powerHp: 218, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1395, engineCode: 'DGEB' } }
             ]
          },
          {
             name: 'Mk4',
             code: 'mk4',
             yearStart: 2024,
             yearEnd: null,
             trims: [
                { name: '2.0 TSI 4x4', slug: '20-tsi-4x4', bodyType: 'WAGON', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 265, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984, engineCode: 'DNPA' } }
             ]
          }
       ]
    },
    // --- Yeti ---
    {
       name: 'Yeti',
       slug: 'yeti',
       generations: [
          {
             name: 'Gen 1',
             code: '5l',
             yearStart: 2009,
             yearEnd: 2017,
             trims: [
                { name: '2.0 TDI 4x4', slug: '20-tdi-4x4', bodyType: 'SUV', yearStart: 2009, yearEnd: 2017, powertrain: { fuelType: 'DIESEL', powerHp: 170, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1968, engineCode: 'CEGA' } }
             ]
          }
       ]
    },
    // --- Kodiaq ---
    {
       name: 'Kodiaq',
       slug: 'kodiaq',
       generations: [
          {
             name: 'Mk1',
             code: 'ns7',
             yearStart: 2016,
             yearEnd: 2024,
             trims: [
                { name: 'vRS Bi-TDI', slug: 'vrs-bitdi', bodyType: 'SUV', yearStart: 2018, yearEnd: 2021, powertrain: { fuelType: 'DIESEL', powerHp: 240, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1968, engineCode: 'CUAA' } },
                { name: 'vRS TSI', slug: 'vrs-tsi', bodyType: 'SUV', yearStart: 2021, yearEnd: 2024, powertrain: { fuelType: 'PETROL', powerHp: 245, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984, engineCode: 'DNPA' } }
             ]
          },
          {
             name: 'Mk2',
             code: 'mk2',
             yearStart: 2024,
             yearEnd: null,
             trims: [
                { name: '2.0 TDI 4x4', slug: '20-tdi-4x4', bodyType: 'SUV', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'DIESEL', powerHp: 193, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1968, engineCode: 'DXPA' } }
             ]
          }
       ]
    },
    // --- Karoq ---
    {
       name: 'Karoq',
       slug: 'karoq',
       generations: [
          {
             name: 'Gen 1',
             code: 'nu7',
             yearStart: 2017,
             yearEnd: null,
             trims: [
                { name: 'SportLine 2.0 TSI 4x4', slug: 'sportline-20-tsi-4x4', bodyType: 'SUV', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 190, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984, engineCode: 'DKZA' } }
             ]
          }
       ]
    },
    // --- Kamiq ---
    {
       name: 'Kamiq',
       slug: 'kamiq',
       generations: [
          {
             name: 'Gen 1',
             code: 'nw4',
             yearStart: 2019,
             yearEnd: null,
             trims: [
                { name: '1.5 TSI', slug: '15-tsi', bodyType: 'SUV', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498, engineCode: 'DPCA' } }
             ]
          }
       ]
    },
    // --- Roomster ---
    {
       name: 'Roomster',
       slug: 'roomster',
       generations: [
          {
             name: 'Gen 1',
             code: '5j',
             yearStart: 2006,
             yearEnd: 2015,
             trims: [
                { name: '1.6 TDI', slug: '16-tdi', bodyType: 'WAGON', yearStart: 2010, yearEnd: 2015, powertrain: { fuelType: 'DIESEL', powerHp: 105, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1598, engineCode: 'CAYC' } }
             ]
          }
       ]
    },
    // --- Enyaq iV ---
    {
       name: 'Enyaq iV',
       slug: 'enyaq-iv',
       generations: [
          {
             name: 'Gen 1',
             code: 'meb',
             yearStart: 2020,
             yearEnd: null,
             trims: [
                { name: 'vRS', slug: 'vrs', bodyType: 'SUV', yearStart: 2022, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 299, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } },
                { name: '80', slug: '80', bodyType: 'SUV', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 204, transmissionType: 'SINGLE_SPEED', drivetrain: 'RWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- Elroq ---
    {
       name: 'Elroq',
       slug: 'elroq',
       generations: [
          {
             name: 'Gen 1',
             code: 'meb-entry',
             yearStart: 2024,
             yearEnd: null,
             trims: [
                { name: '85', slug: '85', bodyType: 'SUV', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 286, transmissionType: 'SINGLE_SPEED', drivetrain: 'RWD', isElectric: true } }
             ]
          }
       ]
    }
  ]
};

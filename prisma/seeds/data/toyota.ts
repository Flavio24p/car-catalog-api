import { MakeData } from './types';

export const toyotaData: MakeData = {
  models: [
    // --- COROLLA ---
    {
      name: 'Corolla',
      slug: 'corolla',
      generations: [
        {
          name: 'E110',
          code: 'e110',
          yearStart: 1995,
          yearEnd: 2002,
          trims: [
            { name: '1.6 GLi', slug: '16-gli', bodyType: 'SEDAN', yearStart: 1997, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 110, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1587, engineCode: '4A-FE' } },
            { name: '1.3 XLi', slug: '13-xli', bodyType: 'SEDAN', yearStart: 1995, yearEnd: 2000, powertrain: { fuelType: 'PETROL', powerHp: 88, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1332, engineCode: '4E-FE' } }
          ]
        },
        {
          name: 'E120',
          code: 'e120',
          yearStart: 2000,
          yearEnd: 2007,
          trims: [
            { name: '1.6 VVT-i', slug: '16-vvt-i', bodyType: 'HATCHBACK', yearStart: 2002, yearEnd: 2007, powertrain: { fuelType: 'PETROL', powerHp: 110, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1598, engineCode: '3ZZ-FE' } },
            { name: 'T-Sport', slug: 't-sport', bodyType: 'HATCHBACK', yearStart: 2002, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 192, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1796, engineCode: '2ZZ-GE' } },
            { name: '2.0 D-4D', slug: '20-d4d', bodyType: 'HATCHBACK', yearStart: 2002, yearEnd: 2007, powertrain: { fuelType: 'DIESEL', powerHp: 90, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1995, engineCode: '1CD-FTV' } }
          ]
        },
         {
          name: 'E140/E150',
          code: 'e140',
          yearStart: 2006,
          yearEnd: 2013,
          trims: [
             { name: '1.8 VVT-i', slug: '18-vvt-i', bodyType: 'SEDAN', yearStart: 2007, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 132, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 1798, engineCode: '2ZR-FE' } }
          ]
        },
        {
          name: 'E170',
          code: 'e170',
          yearStart: 2013,
          yearEnd: 2019,
          trims: [
             { name: '1.8 Eco', slug: '18-eco', bodyType: 'SEDAN', yearStart: 2014, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 140, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1798, engineCode: '2ZR-FAE' } }
          ]
        },
        {
          name: 'E210',
          code: 'e210',
          yearStart: 2018,
          yearEnd: null,
          trims: [
            { name: '1.8 Hybrid', slug: '18-hybrid', bodyType: 'HATCHBACK', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'HYBRID', powerHp: 122, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1798, engineCode: '2ZR-FXE' } },
            { name: '2.0 Hybrid', slug: '20-hybrid', bodyType: 'WAGON', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'HYBRID', powerHp: 180, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1987, engineCode: 'M20A-FXS' } },
            { name: 'GR Corolla', slug: 'gr-corolla', bodyType: 'HATCHBACK', yearStart: 2022, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1618, engineCode: 'G16E-GTS' } }
          ]
        }
      ]
    },
    // --- CAMRY ---
    {
      name: 'Camry',
      slug: 'camry',
      generations: [
        {
          name: 'XV20',
          code: 'xv20',
          yearStart: 1996,
          yearEnd: 2001,
          trims: [
            { name: '2.2 LE', slug: '22-le', bodyType: 'SEDAN', yearStart: 1997, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 133, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2164, engineCode: '5S-FE' } },
             { name: '3.0 V6 XLE', slug: '30-v6-xle', bodyType: 'SEDAN', yearStart: 1997, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 192, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2995, engineCode: '1MZ-FE' } }
          ]
        },
        {
          name: 'XV30',
          code: 'xv30',
          yearStart: 2001,
          yearEnd: 2006,
          trims: [
            { name: '2.4 VVTi', slug: '24-vvti', bodyType: 'SEDAN', yearStart: 2002, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 157, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2362, engineCode: '2AZ-FE' } }
          ]
        },
        {
          name: 'XV40',
          code: 'xv40',
          yearStart: 2006,
          yearEnd: 2011,
          trims: [
             { name: 'Hybrid', slug: 'hybrid', bodyType: 'SEDAN', yearStart: 2007, yearEnd: 2011, powertrain: { fuelType: 'HYBRID', powerHp: 187, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 2362, engineCode: '2AZ-FXE' } }
          ]
        },
        {
           name: 'XV50',
           code: 'xv50',
           yearStart: 2011,
           yearEnd: 2017,
           trims: [
              { name: '2.5 SE', slug: '25-se', bodyType: 'SEDAN', yearStart: 2012, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 178, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2494, engineCode: '2AR-FE' } }
           ]
        },
        {
           name: 'XV70',
           code: 'xv70',
           yearStart: 2017,
           yearEnd: 2024,
           trims: [
              { name: 'TRD V6', slug: 'trd-v6', bodyType: 'SEDAN', yearStart: 2020, yearEnd: 2024, powertrain: { fuelType: 'PETROL', powerHp: 301, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 3456, engineCode: '2GR-FKS' } },
              { name: '2.5 Hybrid', slug: '25-hybrid', bodyType: 'SEDAN', yearStart: 2018, yearEnd: 2024, powertrain: { fuelType: 'HYBRID', powerHp: 218, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 2487, engineCode: 'A25A-FXS' } }
           ]
        },
        {
           name: 'XV80',
           code: 'xv80',
           yearStart: 2024,
           yearEnd: null,
           trims: [
              { name: '2.5 Hybrid AWD', slug: '25-hybrid-awd', bodyType: 'SEDAN', yearStart: 2025, yearEnd: null, powertrain: { fuelType: 'HYBRID', powerHp: 232, transmissionType: 'CVT', drivetrain: 'AWD', displacementCc: 2487, engineCode: 'A25A-FXS' } }
           ]
        }
      ]
    },
    // --- YARIS ---
    {
       name: 'Yaris',
       slug: 'yaris',
       generations: [
         {
           name: 'XP10',
           code: 'xp10',
           yearStart: 1999,
           yearEnd: 2005,
           trims: [
               { name: '1.0 VVT-i', slug: '10-vvt-i', bodyType: 'HATCHBACK', yearStart: 1999, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 68, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 998, engineCode: '1SZ-FE' } },
               { name: 'T-Sport', slug: 't-sport', bodyType: 'HATCHBACK', yearStart: 2001, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 105, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1497, engineCode: '1NZ-FE' } }
           ]
         },
         {
           name: 'XP90',
           code: 'xp90',
           yearStart: 2005,
           yearEnd: 2011,
           trims: [
                { name: '1.3 VVT-i', slug: '13-vvt-i', bodyType: 'HATCHBACK', yearStart: 2005, yearEnd: 2011, powertrain: { fuelType: 'PETROL', powerHp: 87, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1298, engineCode: '2SZ-FE' } }
           ]
         },
         {
           name: 'XP130',
           code: 'xp130',
           yearStart: 2011,
           yearEnd: 2020,
           trims: [
                { name: 'Hybrid', slug: 'hybrid', bodyType: 'HATCHBACK', yearStart: 2012, yearEnd: 2020, powertrain: { fuelType: 'HYBRID', powerHp: 100, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1497, engineCode: '1NZ-FXE' } },
                { name: 'GRMN', slug: 'grmn', bodyType: 'HATCHBACK', yearStart: 2018, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 212, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1798, engineCode: '2ZR-FE Supercharged' } }
           ]
         },
         {
            name: 'XP210',
            code: 'xp210',
            yearStart: 2020,
            yearEnd: null,
            trims: [
                 { name: '1.5 Hybrid', slug: '15-hybrid', bodyType: 'HATCHBACK', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'HYBRID', powerHp: 116, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1490, engineCode: 'M15A-FXE' } },
                 { name: 'GR Yaris', slug: 'gr-yaris', bodyType: 'HATCHBACK', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 261, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1618, engineCode: 'G16E-GTS' } }
            ]
         }
       ]
    },
    // --- RAV4 ---
    {
      name: 'RAV4',
      slug: 'rav4',
      generations: [
         {
           name: 'XA10',
           code: 'xa10',
           yearStart: 1994,
           yearEnd: 2000,
           trims: [
             { name: '2.0 4WD', slug: '20-4wd', bodyType: 'SUV', yearStart: 1996, yearEnd: 2000, powertrain: { fuelType: 'PETROL', powerHp: 129, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1998, engineCode: '3S-FE' } }
           ]
         },
         {
           name: 'XA20',
           code: 'xa20',
           yearStart: 2000,
           yearEnd: 2005,
           trims: [
             { name: '2.0 D-4D', slug: '20-d4d', bodyType: 'SUV', yearStart: 2001, yearEnd: 2005, powertrain: { fuelType: 'DIESEL', powerHp: 116, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1995, engineCode: '1CD-FTV' } }
           ]
         },
         {
           name: 'XA30',
           code: 'xa30',
           yearStart: 2005,
           yearEnd: 2012,
           trims: [
              { name: '2.2 D-CAT', slug: '22-d-cat', bodyType: 'SUV', yearStart: 2006, yearEnd: 2012, powertrain: { fuelType: 'DIESEL', powerHp: 177, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 2231, engineCode: '2AD-FHV' } }
           ]
         },
         {
           name: 'XA40',
           code: 'xa40',
           yearStart: 2013,
           yearEnd: 2018,
           trims: [
              { name: '2.5 Hybrid', slug: '25-hybrid', bodyType: 'SUV', yearStart: 2016, yearEnd: 2018, powertrain: { fuelType: 'HYBRID', powerHp: 197, transmissionType: 'CVT', drivetrain: 'AWD', displacementCc: 2494, engineCode: '2AR-FXE' } }
           ]
         },
         {
           name: 'XA50',
           code: 'xa50',
           yearStart: 2019,
           yearEnd: null,
           trims: [
              { name: 'Prime PHEV', slug: 'prime-phev', bodyType: 'SUV', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 306, transmissionType: 'CVT', drivetrain: 'AWD', displacementCc: 2487, engineCode: 'A25A-FXS' } },
              { name: 'Hybrid AWD-i', slug: 'hybrid-awd-i', bodyType: 'SUV', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'HYBRID', powerHp: 222, transmissionType: 'CVT', drivetrain: 'AWD', displacementCc: 2487, engineCode: 'A25A-FXS' } }
           ]
         }
      ]
    },
    // --- PRIUS ---
    {
      name: 'Prius',
      slug: 'prius',
      generations: [
        {
          name: 'XW10',
          code: 'xw10',
          yearStart: 1997,
          yearEnd: 2003,
          trims: [
             { name: '1.5 Hybrid', slug: '15-hybrid', bodyType: 'SEDAN', yearStart: 1997, yearEnd: 2003, powertrain: { fuelType: 'HYBRID', powerHp: 72, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1497, engineCode: '1NZ-FXE' } }
          ]
        },
        {
           name: 'XW20',
           code: 'xw20',
           yearStart: 2003,
           yearEnd: 2009,
           trims: [
              { name: '1.5 Hybrid', slug: '15-hybrid', bodyType: 'HATCHBACK', yearStart: 2003, yearEnd: 2009, powertrain: { fuelType: 'HYBRID', powerHp: 110, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1497, engineCode: '1NZ-FXE' } }
           ]
        },
        {
           name: 'XW30',
           code: 'xw30',
           yearStart: 2009,
           yearEnd: 2015,
           trims: [
               { name: '1.8 Hybrid', slug: '18-hybrid', bodyType: 'HATCHBACK', yearStart: 2009, yearEnd: 2015, powertrain: { fuelType: 'HYBRID', powerHp: 136, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1798, engineCode: '2ZR-FXE' } }
           ]
        },
        {
           name: 'XW50',
           code: 'xw50',
           yearStart: 2015,
           yearEnd: 2022,
           trims: [
                { name: 'Prime', slug: 'prime', bodyType: 'HATCHBACK', yearStart: 2016, yearEnd: 2022, powertrain: { fuelType: 'PHEV', powerHp: 122, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1798, engineCode: '2ZR-FXE' } }
           ]
        },
        {
           name: 'XW60',
           code: 'xw60',
           yearStart: 2023,
           yearEnd: null,
           trims: [
              { name: '2.0 PHEV', slug: '20-phev', bodyType: 'HATCHBACK', yearStart: 2023, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 223, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1987, engineCode: 'M20A-FXS' } }
           ]
        }
      ]
    },
    // --- SUPRA ---
    {
       name: 'Supra',
       slug: 'supra',
       generations: [
          {
             name: 'A80',
             code: 'a80',
             yearStart: 1993,
             yearEnd: 2002,
             trims: [
                { name: 'Twin Turbo', slug: 'twin-turbo', bodyType: 'COUPE', yearStart: 1993, yearEnd: 2002, powertrain: { fuelType: 'PETROL', powerHp: 326, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 2997, engineCode: '2JZ-GTE' } }
             ]
          },
          {
             name: 'A90',
             code: 'a90',
             yearStart: 2019,
             yearEnd: null,
             trims: [
                { name: '3.0 Premium', slug: '30-premium', bodyType: 'COUPE', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 340, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2998, engineCode: 'B58' } },
                { name: '2.0', slug: '20', bodyType: 'COUPE', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 258, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 1998, engineCode: 'B48' } }
             ]
          }
       ]
    },
    // --- LAND CRUISER ---
    {
        name: 'Land Cruiser',
        slug: 'land-cruiser',
        generations: [
           {
              name: 'J100',
              code: 'j100',
              yearStart: 1998,
              yearEnd: 2007,
              trims: [
                 { name: '4.7 V8', slug: '47-v8', bodyType: 'SUV', yearStart: 1998, yearEnd: 2007, powertrain: { fuelType: 'PETROL', powerHp: 230, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 4664, engineCode: '2UZ-FE' } }
              ]
           },
           {
              name: 'J200',
              code: 'j200',
              yearStart: 2007,
              yearEnd: 2021,
              trims: [
                  { name: '4.5 V8 D-4D', slug: '45-v8-d4d', bodyType: 'SUV', yearStart: 2007, yearEnd: 2021, powertrain: { fuelType: 'DIESEL', powerHp: 286, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 4461, engineCode: '1VD-FTV' } }
              ]
           },
           {
               name: 'J300',
               code: 'j300',
               yearStart: 2021,
               yearEnd: null,
               trims: [
                   { name: '3.5 V6 Twin Turbo', slug: '35-v6-twin-turbo', bodyType: 'SUV', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 415, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 3445, engineCode: 'V35A-FTS' } }
               ]
           }
        ]
    },
    // --- HILUX ---
    {
        name: 'Hilux',
        slug: 'hilux',
        generations: [
            {
               name: 'N140/N150/N160/N170',
               code: 'n160',
               yearStart: 1997,
               yearEnd: 2004,
               trims: [
                   { name: '2.4 D', slug: '24-d', bodyType: 'PICKUP', yearStart: 1997, yearEnd: 2004, powertrain: { fuelType: 'DIESEL', powerHp: 75, transmissionType: 'MANUAL', drivetrain: 'FOUR_X_FOUR', displacementCc: 2446, engineCode: '2L' } }
               ]
            },
           {
               name: 'AN10/AN20/AN30',
               code: 'an10',
               yearStart: 2004,
               yearEnd: 2015,
               trims: [
                   { name: '3.0 D-4D', slug: '30-d4d', bodyType: 'PICKUP', yearStart: 2005, yearEnd: 2015, powertrain: { fuelType: 'DIESEL', powerHp: 171, transmissionType: 'MANUAL', drivetrain: 'FOUR_X_FOUR', displacementCc: 2982, engineCode: '1KD-FTV' } }
               ]
           },
           {
                name: 'AN120/AN130',
                code: 'an120',
                yearStart: 2015,
                yearEnd: null,
                trims: [
                    { name: '2.8 D-4D Invincible', slug: '28-d-4d-invincible', bodyType: 'PICKUP', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'DIESEL', powerHp: 204, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 2755, engineCode: '1GD-FTV' } }
                ]
           }
        ]
    }
  ]
};

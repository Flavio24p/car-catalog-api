import { MakeData } from './types';

export const bmwData: MakeData = {
  models: [
    // --- 1 Series ---
    {
      name: '1 Series',
      slug: '1-series',
      generations: [
        {
          name: 'E87',
          code: 'e87',
          yearStart: 2004,
          yearEnd: 2011,
          trims: [
            { name: '120d', slug: '120d', bodyType: 'HATCHBACK', yearStart: 2004, yearEnd: 2011, powertrain: { fuelType: 'DIESEL', powerHp: 163, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 1995, engineCode: 'M47' } },
            { name: '130i', slug: '130i', bodyType: 'HATCHBACK', yearStart: 2005, yearEnd: 2011, powertrain: { fuelType: 'PETROL', powerHp: 265, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 2996, engineCode: 'N52' } }
          ]
        },
        {
          name: 'F20',
          code: 'f20',
          yearStart: 2011,
          yearEnd: 2019,
          trims: [
             { name: 'M140i', slug: 'm140i', bodyType: 'HATCHBACK', yearStart: 2016, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 340, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2998, engineCode: 'B58' } }
          ]
        },
        {
           name: 'F40',
           code: 'f40',
           yearStart: 2019,
           yearEnd: null,
           trims: [
              { name: 'M135i xDrive', slug: 'm135i-xdrive', bodyType: 'HATCHBACK', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 306, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1998, engineCode: 'B48' } }
           ]
        }
      ]
    },
    // --- 2 Series ---
    {
      name: '2 Series',
      slug: '2-series',
      generations: [
        {
          name: 'F22',
          code: 'f22',
          yearStart: 2014,
          yearEnd: 2021,
          trims: [
            { name: 'M235i', slug: 'm235i', bodyType: 'COUPE', yearStart: 2014, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 326, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2979, engineCode: 'N55' } },
            { name: 'M2 Competition', slug: 'm2-competition', bodyType: 'COUPE', yearStart: 2018, yearEnd: 2021, powertrain: { fuelType: 'PETROL', powerHp: 410, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 2979, engineCode: 'S55' } }
          ]
        },
        {
           name: 'G42',
           code: 'g42',
           yearStart: 2021,
           yearEnd: null,
           trims: [
              { name: 'M240i xDrive', slug: 'm240i-xdrive', bodyType: 'COUPE', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 374, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2998, engineCode: 'B58' } }
           ]
        }
      ]
    },
    // --- 3 Series ---
    {
      name: '3 Series',
      slug: '3-series',
      generations: [
        {
          name: 'E36',
          code: 'e36',
          yearStart: 1990,
          yearEnd: 2000,
          trims: [
            { name: '325i', slug: '325i', bodyType: 'SEDAN', yearStart: 1991, yearEnd: 1995, powertrain: { fuelType: 'PETROL', powerHp: 192, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 2494, engineCode: 'M50' } },
            { name: 'M3 3.0', slug: 'm3-30', bodyType: 'COUPE', yearStart: 1992, yearEnd: 1995, powertrain: { fuelType: 'PETROL', powerHp: 286, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 2990, engineCode: 'S50' } }
          ]
        },
        {
          name: 'E46',
          code: 'e46',
          yearStart: 1998,
          yearEnd: 2006,
          trims: [
            { name: '330i', slug: '330i', bodyType: 'SEDAN', yearStart: 2000, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 231, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 2979, engineCode: 'M54' } },
            { name: 'M3', slug: 'm3', bodyType: 'COUPE', yearStart: 2000, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 343, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3246, engineCode: 'S54' } }
          ]
        },
        {
          name: 'E90',
          code: 'e90',
          yearStart: 2005,
          yearEnd: 2013,
          trims: [
             { name: '335i', slug: '335i', bodyType: 'SEDAN', yearStart: 2006, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 306, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2979, engineCode: 'N54' } },
             { name: 'M3', slug: 'm3', bodyType: 'SEDAN', yearStart: 2007, yearEnd: 2011, powertrain: { fuelType: 'PETROL', powerHp: 420, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3999, engineCode: 'S65' } }
          ]
        },
        {
          name: 'F30',
          code: 'f30',
          yearStart: 2011,
          yearEnd: 2019,
          trims: [
             { name: '340i', slug: '340i', bodyType: 'SEDAN', yearStart: 2015, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 326, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2998, engineCode: 'B58' } },
             { name: 'M3', slug: 'm3', bodyType: 'SEDAN', yearStart: 2014, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 431, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 2979, engineCode: 'S55' } }
          ]
        },
        {
           name: 'G20',
           code: 'g20',
           yearStart: 2018,
           yearEnd: null,
           trims: [
              { name: 'M340i xDrive', slug: 'm340i-xdrive', bodyType: 'SEDAN', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 374, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2998, engineCode: 'B58' } },
              { name: 'M3 Competition', slug: 'm3-competition', bodyType: 'SEDAN', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 510, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2993, engineCode: 'S58' } }
           ]
        }
      ]
    },
    // --- 4 Series ---
    {
       name: '4 Series',
       slug: '4-series',
       generations: [
         {
           name: 'F32',
           code: 'f32',
           yearStart: 2013,
           yearEnd: 2020,
           trims: [
             { name: '435i', slug: '435i', bodyType: 'COUPE', yearStart: 2013, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 306, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2979, engineCode: 'N55' } },
             { name: 'M4', slug: 'm4', bodyType: 'COUPE', yearStart: 2014, yearEnd: 2020, powertrain: { fuelType: 'PETROL', powerHp: 431, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 2979, engineCode: 'S55' } }
           ]
         },
         {
           name: 'G22',
           code: 'g22',
           yearStart: 2020,
           yearEnd: null,
           trims: [
              { name: 'M440i xDrive', slug: 'm440i-xdrive', bodyType: 'COUPE', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 374, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2998, engineCode: 'B58' } },
              { name: 'M4 Competition', slug: 'm4-competition', bodyType: 'COUPE', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 510, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2993, engineCode: 'S58' } }
           ]
         }
       ]
    },
    // --- 5 Series ---
    {
      name: '5 Series',
      slug: '5-series',
      generations: [
        {
          name: 'E39',
          code: 'e39',
          yearStart: 1995,
          yearEnd: 2003,
          trims: [
             { name: '530d', slug: '530d', bodyType: 'SEDAN', yearStart: 1998, yearEnd: 2003, powertrain: { fuelType: 'DIESEL', powerHp: 193, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2926, engineCode: 'M57' } },
             { name: 'M5', slug: 'm5', bodyType: 'SEDAN', yearStart: 1998, yearEnd: 2003, powertrain: { fuelType: 'PETROL', powerHp: 400, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 4941, engineCode: 'S62' } }
          ]
        },
        {
          name: 'E60',
          code: 'e60',
          yearStart: 2003,
          yearEnd: 2010,
          trims: [
             { name: 'M5', slug: 'm5', bodyType: 'SEDAN', yearStart: 2005, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 507, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 4999, engineCode: 'S85' } }
          ]
        },
        {
          name: 'F10',
          code: 'f10',
          yearStart: 2010,
          yearEnd: 2017,
          trims: [
             { name: '550i', slug: '550i', bodyType: 'SEDAN', yearStart: 2010, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 408, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 4395, engineCode: 'N63' } },
             { name: 'M5', slug: 'm5', bodyType: 'SEDAN', yearStart: 2011, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 560, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 4395, engineCode: 'S63' } }
          ]
        },
        {
           name: 'G30',
           code: 'g30',
           yearStart: 2017,
           yearEnd: 2023,
           trims: [
              { name: 'M5 Competition', slug: 'm5-competition', bodyType: 'SEDAN', yearStart: 2018, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 625, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4395, engineCode: 'S63' } }
           ]
        }
      ]
    },
    // --- 7 Series ---
    {
       name: '7 Series',
       slug: '7-series',
       generations: [
         {
           name: 'E38',
           code: 'e38',
           yearStart: 1994,
           yearEnd: 2001,
           trims: [
              { name: '740i', slug: '740i', bodyType: 'SEDAN', yearStart: 1994, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 286, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 4398, engineCode: 'M62' } },
              { name: '750i', slug: '750i', bodyType: 'SEDAN', yearStart: 1994, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 326, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5379, engineCode: 'M73' } }
           ]
         },
         {
            name: 'G11',
            code: 'g11',
            yearStart: 2015,
            yearEnd: 2022,
            trims: [
               { name: 'M760Li', slug: 'm760li', bodyType: 'SEDAN', yearStart: 2016, yearEnd: 2022, powertrain: { fuelType: 'PETROL', powerHp: 610, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 6592, engineCode: 'N74' } }
            ]
         },
         {
            name: 'G70',
            code: 'g70',
            yearStart: 2022,
            yearEnd: null,
            trims: [
               { name: 'i7 xDrive60', slug: 'i7-xdrive60', bodyType: 'SEDAN', yearStart: 2022, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 544, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
            ]
         }
       ]
    },
    // --- 8 Series ---
    {
       name: '8 Series',
       slug: '8-series',
       generations: [
          {
             name: 'E31',
             code: 'e31',
             yearStart: 1990,
             yearEnd: 1999,
             trims: [
                { name: '850CSi', slug: '850csi', bodyType: 'COUPE', yearStart: 1992, yearEnd: 1996, powertrain: { fuelType: 'PETROL', powerHp: 380, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 5576, engineCode: 'S70' } }
             ]
          },
          {
             name: 'G15',
             code: 'g15',
             yearStart: 2018,
             yearEnd: null,
             trims: [
                { name: 'M8 Competition', slug: 'm8-competition', bodyType: 'COUPE', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 625, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4395, engineCode: 'S63' } }
             ]
          }
       ]
    },
    // --- Z Series ---
    {
       name: 'Z3',
       slug: 'z3',
       generations: [
          {
             name: 'E36/7',
             code: 'e36-7',
             yearStart: 1995,
             yearEnd: 2002,
             trims: [
                { name: 'M Roadster', slug: 'm-roadster', bodyType: 'CONVERTIBLE', yearStart: 1997, yearEnd: 2002, powertrain: { fuelType: 'PETROL', powerHp: 321, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3201, engineCode: 'S50' } }
             ]
          }
       ]
    },
    {
       name: 'Z4',
       slug: 'z4',
       generations: [
          {
             name: 'E85',
             code: 'e85',
             yearStart: 2002,
             yearEnd: 2008,
             trims: [
                { name: '3.0si', slug: '30si', bodyType: 'CONVERTIBLE', yearStart: 2006, yearEnd: 2008, powertrain: { fuelType: 'PETROL', powerHp: 265, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 2996, engineCode: 'N52' } }
             ]
          },
          {
             name: 'G29',
             code: 'g29',
             yearStart: 2018,
             yearEnd: null,
             trims: [
                { name: 'M40i', slug: 'm40i', bodyType: 'CONVERTIBLE', yearStart: 2018, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 340, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2998, engineCode: 'B58' } }
             ]
          }
       ]
    },
    // --- X Series ---
    {
       name: 'X3',
       slug: 'x3',
       generations: [
          {
             name: 'E83',
             code: 'e83',
             yearStart: 2003,
             yearEnd: 2010,
             trims: [
                { name: '3.0d', slug: '30d', bodyType: 'SUV', yearStart: 2003, yearEnd: 2010, powertrain: { fuelType: 'DIESEL', powerHp: 204, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2993, engineCode: 'M57' } }
             ]
          },
          {
             name: 'G01',
             code: 'g01',
             yearStart: 2017,
             yearEnd: 2024,
             trims: [
                { name: 'X3 M Competition', slug: 'x3-m-competition', bodyType: 'SUV', yearStart: 2019, yearEnd: 2024, powertrain: { fuelType: 'PETROL', powerHp: 510, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2993, engineCode: 'S58' } }
             ]
          }
       ]
    },
    {
       name: 'X5',
       slug: 'x5',
       generations: [
          {
             name: 'E53',
             code: 'e53',
             yearStart: 1999,
             yearEnd: 2006,
             trims: [
                { name: '4.8is', slug: '48is', bodyType: 'SUV', yearStart: 2004, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 360, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4799, engineCode: 'N62' } }
             ]
          },
          {
             name: 'E70',
             code: 'e70',
             yearStart: 2006,
             yearEnd: 2013,
             trims: [
                { name: 'X5 M', slug: 'x5-m', bodyType: 'SUV', yearStart: 2009, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 555, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4395, engineCode: 'S63' } }
             ]
          },
          {
             name: 'G05',
             code: 'g05',
             yearStart: 2018,
             yearEnd: null,
             trims: [
                { name: 'M50d', slug: 'm50d', bodyType: 'SUV', yearStart: 2018, yearEnd: 2020, powertrain: { fuelType: 'DIESEL', powerHp: 400, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2993, engineCode: 'B57' } }
             ]
          }
       ]
    },
    {
       name: 'XM',
       slug: 'xm',
       generations: [
          {
             name: 'G09',
             code: 'g09',
             yearStart: 2022,
             yearEnd: null,
             trims: [
                { name: 'Label Red', slug: 'label-red', bodyType: 'SUV', yearStart: 2023, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 748, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4395, engineCode: 'S68' } }
             ]
          }
       ]
    },
    // --- i Series ---
    {
       name: 'i3',
       slug: 'i3',
       generations: [
          {
             name: 'I01',
             code: 'i01',
             yearStart: 2013,
             yearEnd: 2022,
             trims: [
                { name: '120Ah', slug: '120ah', bodyType: 'HATCHBACK', yearStart: 2018, yearEnd: 2022, powertrain: { fuelType: 'ELECTRIC', powerHp: 170, transmissionType: 'SINGLE_SPEED', drivetrain: 'RWD', isElectric: true } }
             ]
          }
       ]
    },
    {
       name: 'i8',
       slug: 'i8',
       generations: [
          {
             name: 'I12',
             code: 'i12',
             yearStart: 2014,
             yearEnd: 2020,
             trims: [
                { name: 'Coupe', slug: 'coupe', bodyType: 'COUPE', yearStart: 2014, yearEnd: 2020, powertrain: { fuelType: 'PHEV', powerHp: 362, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1499, engineCode: 'B38' } }
             ]
          }
       ]
    }
  ]
};

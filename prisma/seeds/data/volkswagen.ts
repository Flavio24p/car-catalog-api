import { MakeData } from './types';

export const volkswagenData: MakeData = {
  models: [
    // --- GOLF ---
    {
      name: 'Golf',
      slug: 'golf',
      generations: [
        {
          name: 'Mk3',
          code: 'mk3',
          yearStart: 1991,
          yearEnd: 1999,
          trims: [
            { name: 'GTI 2.0 8v', slug: 'gti-20-8v', bodyType: 'HATCHBACK', yearStart: 1995, yearEnd: 1999, powertrain: { fuelType: 'PETROL', powerHp: 115, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1984 } },
            { name: 'VR6 2.8', slug: 'vr6', bodyType: 'HATCHBACK', yearStart: 1995, yearEnd: 1999, powertrain: { fuelType: 'PETROL', powerHp: 174, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2792 } },
             { name: '1.9 TDI', slug: '19-tdi', bodyType: 'HATCHBACK', yearStart: 1995, yearEnd: 1999, powertrain: { fuelType: 'DIESEL', powerHp: 90, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1896 } }
          ]
        },
        {
          name: 'Mk4',
          code: 'mk4',
          yearStart: 1997,
          yearEnd: 2003,
          trims: [
            { name: '1.6', slug: '16', bodyType: 'HATCHBACK', yearStart: 1997, yearEnd: 2003, powertrain: { fuelType: 'PETROL', powerHp: 100, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1595 } },
            { name: 'GTI 1.8T', slug: 'gti-18t', bodyType: 'HATCHBACK', yearStart: 1998, yearEnd: 2003, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1781 } },
            { name: 'R32', slug: 'r32', bodyType: 'HATCHBACK', yearStart: 2002, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 241, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 3189 } }
          ]
        },
        {
          name: 'Mk5',
          code: 'mk5',
          yearStart: 2003,
          yearEnd: 2009,
          trims: [
            { name: 'GTI', slug: 'gti', bodyType: 'HATCHBACK', yearStart: 2004, yearEnd: 2009, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } },
            { name: '1.9 TDI Trendline', slug: '19-tdi-trendline', bodyType: 'HATCHBACK', yearStart: 2003, yearEnd: 2008, powertrain: { fuelType: 'DIESEL', powerHp: 105, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1896 } }
          ]
        },
        {
          name: 'Mk6',
          code: 'mk6',
          yearStart: 2008,
          yearEnd: 2012,
          trims: [
            { name: 'GTI', slug: 'gti', bodyType: 'HATCHBACK', yearStart: 2009, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 210, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } },
            { name: 'R', slug: 'r', bodyType: 'HATCHBACK', yearStart: 2009, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 270, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984 } },
            { name: '1.6 TDI', slug: '16-tdi', bodyType: 'HATCHBACK', yearStart: 2009, yearEnd: 2012, powertrain: { fuelType: 'DIESEL', powerHp: 105, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1598 } }
          ]
        },
        {
          name: 'Mk7',
          code: 'mk7',
          yearStart: 2012,
          yearEnd: 2019,
          trims: [
            { name: 'GTI Performance', slug: 'gti-performance', bodyType: 'HATCHBACK', yearStart: 2013, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 230, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } },
            { name: 'e-Golf', slug: 'e-golf', bodyType: 'HATCHBACK', yearStart: 2014, yearEnd: 2019, powertrain: { fuelType: 'ELECTRIC', powerHp: 136, transmissionType: 'SINGLE_SPEED', drivetrain: 'FWD', isElectric: true } },
            { name: 'R', slug: 'r', bodyType: 'HATCHBACK', yearStart: 2013, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984 } }
          ]
        },
        {
          name: 'Mk8',
          code: 'mk8',
          yearStart: 2019,
          yearEnd: null,
          trims: [
            { name: 'Life 1.5 eTSI', slug: 'life-15-etsi', bodyType: 'HATCHBACK', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'HYBRID', powerHp: 150, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498 } },
            { name: 'GTI Clubsport', slug: 'gti-clubsport', bodyType: 'HATCHBACK', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } },
            { name: 'R', slug: 'r', bodyType: 'HATCHBACK', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 320, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984 } }
          ]
        }
      ]
    },
    // --- POLO ---
    {
      name: 'Polo',
      slug: 'polo',
      generations: [
         {
          name: 'Mk3',
          code: '6n',
          yearStart: 1994,
          yearEnd: 2002,
          trims: [
            { name: '1.4 16v', slug: '14-16v', bodyType: 'HATCHBACK', yearStart: 1996, yearEnd: 1999, powertrain: { fuelType: 'PETROL', powerHp: 100, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1390 } }
          ]
        },
        {
          name: 'Mk4',
          code: '9n',
          yearStart: 2002,
          yearEnd: 2009,
          trims: [
            { name: '1.2', slug: '12', bodyType: 'HATCHBACK', yearStart: 2002, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 64, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1198 } },
            { name: 'GTI', slug: 'gti', bodyType: 'HATCHBACK', yearStart: 2005, yearEnd: 2009, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1781 } }
          ]
        },
        {
          name: 'Mk5',
          code: '6r',
          yearStart: 2009,
          yearEnd: 2017,
          trims: [
            { name: '1.2 TSI', slug: '12-tsi', bodyType: 'HATCHBACK', yearStart: 2009, yearEnd: 2014, powertrain: { fuelType: 'PETROL', powerHp: 105, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1197 } },
            { name: 'GTI', slug: 'gti', bodyType: 'HATCHBACK', yearStart: 2010, yearEnd: 2014, powertrain: { fuelType: 'PETROL', powerHp: 180, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1390 } }
          ]
        },
        {
          name: 'Mk6',
          code: 'aw',
          yearStart: 2017,
          yearEnd: null,
          trims: [
            { name: 'GTI', slug: 'gti', bodyType: 'HATCHBACK', yearStart: 2017, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } },
            { name: 'Style 1.0 TSI', slug: 'style-10-tsi', bodyType: 'HATCHBACK', yearStart: 2017, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 95, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 999 } }
          ]
        }
      ]
    },
    // --- PASSAT ---
    {
      name: 'Passat',
      slug: 'passat',
      generations: [
         {
          name: 'B5',
          code: 'b5',
          yearStart: 1996,
          yearEnd: 2005,
          trims: [
            { name: '1.8T', slug: '18t', bodyType: 'SEDAN', yearStart: 1996, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1781 } },
            { name: 'W8', slug: 'w8', bodyType: 'SEDAN', yearStart: 2001, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 275, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3999 } }
          ]
        },
        {
          name: 'B6',
          code: 'b6',
          yearStart: 2005,
          yearEnd: 2010,
          trims: [
            { name: '2.0 TDI', slug: '20-tdi', bodyType: 'WAGON', yearStart: 2005, yearEnd: 2010, powertrain: { fuelType: 'DIESEL', powerHp: 140, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1968 } },
            { name: 'R36', slug: 'r36', bodyType: 'SEDAN', yearStart: 2008, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 3597 } }
          ]
        },
        {
          name: 'B7',
          code: 'b7',
          yearStart: 2010,
          yearEnd: 2014,
          trims: [
             { name: 'Alltrack 2.0 TDI', slug: 'alltrack-20-tdi', bodyType: 'WAGON', yearStart: 2012, yearEnd: 2014, powertrain: { fuelType: 'DIESEL', powerHp: 170, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1968 } }
          ]
        },
        {
          name: 'B8',
          code: 'b8',
          yearStart: 2015,
          yearEnd: 2023,
          trims: [
             { name: 'GTE', slug: 'gte', bodyType: 'WAGON', yearStart: 2015, yearEnd: 2023, powertrain: { fuelType: 'PHEV', powerHp: 218, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1395 } }
          ]
        },
         {
          name: 'B9',
          code: 'b9',
          yearStart: 2024,
          yearEnd: null,
          trims: [
             { name: 'eHybrid', slug: 'ehybrid', bodyType: 'WAGON', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 272, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498 } }
          ]
        }
      ]
    },
    // --- TIGUAN ---
    {
      name: 'Tiguan',
      slug: 'tiguan',
      generations: [
        {
          name: 'Mk1',
          code: '5n',
          yearStart: 2007,
          yearEnd: 2016,
          trims: [
             { name: '2.0 TSI 4Motion', slug: '20-tsi-4motion', bodyType: 'SUV', yearStart: 2007, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1984 } }
          ]
        },
        {
          name: 'Mk2',
          code: 'ad',
          yearStart: 2016,
          yearEnd: 2023,
          trims: [
            { name: 'R-Line 2.0 TDI', slug: 'r-line-20-tdi', bodyType: 'SUV', yearStart: 2016, yearEnd: 2023, powertrain: { fuelType: 'DIESEL', powerHp: 190, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1968 } },
            { name: 'R', slug: 'r', bodyType: 'SUV', yearStart: 2020, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 320, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984 } }
          ]
        },
         {
          name: 'Mk3',
          code: 'mk3',
          yearStart: 2024,
          yearEnd: null,
          trims: [
             { name: '1.5 eTSI', slug: '15-etsi', bodyType: 'SUV', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'HYBRID', powerHp: 150, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498 } }
          ]
        }
      ]
    },
    // --- ID Series ---
    {
      name: 'ID.3',
      slug: 'id3',
      generations: [
        {
          name: '1st Gen',
          code: 'e1',
          yearStart: 2020,
          yearEnd: null,
          trims: [
            { name: 'Pro Performance', slug: 'pro-performance', bodyType: 'HATCHBACK', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 204, transmissionType: 'SINGLE_SPEED', drivetrain: 'RWD', isElectric: true } }
          ]
        }
      ]
    },
    {
       name: 'ID.4',
       slug: 'id4',
       generations: [
         {
           name: '1st Gen',
           code: 'e2',
           yearStart: 2020,
           yearEnd: null,
           trims: [
             { name: 'GTX', slug: 'gtx', bodyType: 'SUV', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 299, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
           ]
         }
       ]
    },
    {
       name: 'ID.Buzz',
       slug: 'id-buzz',
       generations: [
         {
           name: '1st Gen',
           code: 'eb',
           yearStart: 2022,
           yearEnd: null,
           trims: [
             { name: 'Pro', slug: 'pro', bodyType: 'VAN', yearStart: 2022, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 204, transmissionType: 'SINGLE_SPEED', drivetrain: 'RWD', isElectric: true } }
           ]
         }
       ]
    },
    // --- OTHERS ---
    {
      name: 'Scirocco',
      slug: 'scirocco',
      generations: [
        {
          name: 'Mk3',
          code: 'mk3',
          yearStart: 2008,
          yearEnd: 2017,
          trims: [
            { name: 'R', slug: 'r', bodyType: 'COUPE', yearStart: 2009, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 265, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } },
            { name: '2.0 TDI', slug: '20-tdi', bodyType: 'COUPE', yearStart: 2008, yearEnd: 2017, powertrain: { fuelType: 'DIESEL', powerHp: 140, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1968 } }
          ]
        }
      ]
    },
    {
      name: 'Arteon',
      slug: 'arteon',
      generations: [
        {
          name: '1st Gen',
          code: '3h',
          yearStart: 2017,
          yearEnd: null,
          trims: [
            { name: 'R-Line 2.0 TSI', slug: 'r-line-20-tsi', bodyType: 'SEDAN', yearStart: 2017, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 280, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984 } },
            { name: 'R', slug: 'r', bodyType: 'SEDAN', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 320, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984 } },
            { name: 'Shooting Brake R', slug: 'shooting-brake-r', bodyType: 'WAGON', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 320, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984 } }
          ]
        }
      ]
    },
    {
      name: 'Touareg',
      slug: 'touareg',
      generations: [
        {
          name: 'Mk1',
          code: '7l',
          yearStart: 2002,
          yearEnd: 2010,
          trims: [
             { name: 'V10 TDI', slug: 'v10-tdi', bodyType: 'SUV', yearStart: 2002, yearEnd: 2010, powertrain: { fuelType: 'DIESEL', powerHp: 313, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4921 } }
          ]
        },
        {
          name: 'Mk2',
          code: '7p',
          yearStart: 2010,
          yearEnd: 2018,
          trims: [
             { name: '3.0 V6 TDI', slug: '30-v6-tdi', bodyType: 'SUV', yearStart: 2010, yearEnd: 2018, powertrain: { fuelType: 'DIESEL', powerHp: 240, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2967 } }
          ]
        },
         {
          name: 'Mk3',
          code: 'cr',
          yearStart: 2018,
          yearEnd: null,
          trims: [
             { name: 'R', slug: 'r', bodyType: 'SUV', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 462, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2995 } }
          ]
        }
      ]
    },
    {
      name: 'Phaeton',
      slug: 'phaeton',
      generations: [
        {
          name: '1st Gen',
          code: 'gp0',
          yearStart: 2002,
          yearEnd: 2016,
          trims: [
            { name: 'W12', slug: 'w12', bodyType: 'SEDAN', yearStart: 2002, yearEnd: 2011, powertrain: { fuelType: 'PETROL', powerHp: 450, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 5998 } },
            { name: 'V6 TDI 4Motion', slug: 'v6-tdi-4motion', bodyType: 'SEDAN', yearStart: 2007, yearEnd: 2016, powertrain: { fuelType: 'DIESEL', powerHp: 240, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2967 } }
          ]
        }
      ]
    },
    {
      name: 'Beetle',
      slug: 'beetle',
      generations: [
        {
          name: 'New Beetle',
          code: '9c',
          yearStart: 1997,
          yearEnd: 2011,
          trims: [
             { name: '1.8T', slug: '18t', bodyType: 'HATCHBACK', yearStart: 1999, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1781 } }
          ]
        },
        {
           name: 'A5',
           code: '5c',
           yearStart: 2011,
           yearEnd: 2019,
           trims: [
             { name: '2.0 TSI', slug: '20-tsi', bodyType: 'HATCHBACK', yearStart: 2011, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } }
           ]
        }
      ]
    },
    {
      name: 'Jetta',
      slug: 'jetta',
      generations: [
        {
          name: 'Mk4',
          code: 'a4',
          yearStart: 1999,
          yearEnd: 2005,
          trims: [
            { name: '1.8T GLI', slug: '18t-gli', bodyType: 'SEDAN', yearStart: 2004, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 180, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1781 } }
          ]
        },
        {
          name: 'Mk6',
          code: 'a6',
          yearStart: 2010,
          yearEnd: 2018,
          trims: [
             { name: '2.5 SE', slug: '25-se', bodyType: 'SEDAN', yearStart: 2010, yearEnd: 2014, powertrain: { fuelType: 'PETROL', powerHp: 170, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2480 } }
          ]
        },
        {
           name: 'Mk7',
           code: 'a7',
           yearStart: 2018,
           yearEnd: null,
           trims: [
             { name: 'GLI Autobahn', slug: 'gli-autobahn', bodyType: 'SEDAN', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 228, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984 } }
           ]
        }
      ]
    },
    {
      name: 'Eos',
      slug: 'eos',
      generations: [
        {
          name: '1st Gen',
          code: '1f',
          yearStart: 2006,
          yearEnd: 2015,
          trims: [
             { name: '3.2 V6', slug: '32-v6', bodyType: 'CONVERTIBLE', yearStart: 2006, yearEnd: 2009, powertrain: { fuelType: 'PETROL', powerHp: 250, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 3189 } }
          ]
        }
      ]
    },
    {
       name: 'Up!',
       slug: 'up',
       generations: [
         {
           name: '1st Gen',
           code: 'aa',
           yearStart: 2011,
           yearEnd: 2023,
           trims: [
             { name: 'GTI', slug: 'gti', bodyType: 'HATCHBACK', yearStart: 2018, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 115, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 999 } },
             { name: 'e-Up!', slug: 'e-up', bodyType: 'HATCHBACK', yearStart: 2013, yearEnd: 2023, powertrain: { fuelType: 'ELECTRIC', powerHp: 82, transmissionType: 'SINGLE_SPEED', drivetrain: 'FWD', isElectric: true } }
           ]
         }
       ]
    },
    {
        name: 'Touran',
        slug: 'touran',
        generations: [
            {
                name: '1st Gen',
                code: '1t',
                yearStart: 2003,
                yearEnd: 2015,
                trims: [
                    { name: '2.0 TDI', slug: '20-tdi', bodyType: 'MPV', yearStart: 2010, yearEnd: 2015, powertrain: { fuelType: 'DIESEL', powerHp: 140, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1968 } }
                ]
            },
            {
                name: '2nd Gen',
                code: '5t',
                yearStart: 2015,
                yearEnd: null,
                trims: [
                     { name: 'R-Line 1.5 TSI', slug: 'r-line-15-tsi', bodyType: 'MPV', yearStart: 2018, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498 } }
                ]
            }
        ]
    },
    {
        name: 'Sharan',
        slug: 'sharan',
        generations: [
             {
                name: '2nd Gen',
                code: '7n',
                yearStart: 2010,
                yearEnd: 2022,
                trims: [
                    { name: '2.0 TDI', slug: '20-tdi', bodyType: 'MPV', yearStart: 2010, yearEnd: 2022, powertrain: { fuelType: 'DIESEL', powerHp: 170, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1968 } }
                ]
             }
        ]
    }
  ]
};

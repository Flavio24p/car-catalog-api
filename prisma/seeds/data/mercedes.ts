import { MakeData } from './types';

export const mercedesData: MakeData = {
  models: [
    // --- A-Class ---
    {
      name: 'A-Class',
      slug: 'a-class',
      generations: [
        {
          name: 'W168',
          code: 'w168',
          yearStart: 1997,
          yearEnd: 2004,
          trims: [
            { name: 'A 140', slug: 'a140', bodyType: 'HATCHBACK', yearStart: 1997, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 82, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1397, engineCode: 'M166' } }
          ]
        },
        {
          name: 'W169',
          code: 'w169',
          yearStart: 2004,
          yearEnd: 2012,
          trims: [
             { name: 'A 180 CDI', slug: 'a180-cdi', bodyType: 'HATCHBACK', yearStart: 2004, yearEnd: 2012, powertrain: { fuelType: 'DIESEL', powerHp: 109, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1991, engineCode: 'OM640' } }
          ]
        },
        {
          name: 'W176',
          code: 'w176',
          yearStart: 2012,
          yearEnd: 2018,
          trims: [
             { name: 'A 200', slug: 'a200', bodyType: 'HATCHBACK', yearStart: 2012, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 156, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1595, engineCode: 'M270' } },
             { name: 'A 45 AMG', slug: 'a45-amg', bodyType: 'HATCHBACK', yearStart: 2013, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 381, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1991, engineCode: 'M133' } }
          ]
        },
        {
          name: 'W177',
          code: 'w177',
          yearStart: 2018,
          yearEnd: null,
          trims: [
             { name: 'A 250', slug: 'a250', bodyType: 'HATCHBACK', yearStart: 2018, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 224, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1991, engineCode: 'M260' } },
             { name: 'AMG A 45 S', slug: 'amg-a45-s', bodyType: 'HATCHBACK', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 421, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1991, engineCode: 'M139' } }
          ]
        }
      ]
    },
    // --- B-Class ---
    {
      name: 'B-Class',
      slug: 'b-class',
      generations: [
         {
           name: 'W245',
           code: 'w245',
           yearStart: 2005,
           yearEnd: 2011,
           trims: [
              { name: 'B 200 Turbo', slug: 'b200-turbo', bodyType: 'HATCHBACK', yearStart: 2005, yearEnd: 2011, powertrain: { fuelType: 'PETROL', powerHp: 193, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 2034, engineCode: 'M266' } }
           ]
         },
         {
            name: 'W246',
            code: 'w246',
            yearStart: 2011,
            yearEnd: 2018,
            trims: [
               { name: 'B 180 CDI', slug: 'b180-cdi', bodyType: 'HATCHBACK', yearStart: 2011, yearEnd: 2018, powertrain: { fuelType: 'DIESEL', powerHp: 109, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1796, engineCode: 'OM651' } }
            ]
         },
         {
            name: 'W247',
            code: 'w247',
            yearStart: 2018,
            yearEnd: null,
            trims: [
               { name: 'B 220 d', slug: 'b220-d', bodyType: 'MPV', yearStart: 2018, yearEnd: null, powertrain: { fuelType: 'DIESEL', powerHp: 190, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1950, engineCode: 'OM654' } }
            ]
         }
      ]
    },
    // --- C-Class ---
    {
      name: 'C-Class',
      slug: 'c-class',
      generations: [
        {
          name: 'W202',
          code: 'w202',
          yearStart: 1993,
          yearEnd: 2000,
          trims: [
            { name: 'C 180', slug: 'c180', bodyType: 'SEDAN', yearStart: 1993, yearEnd: 2000, powertrain: { fuelType: 'PETROL', powerHp: 122, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 1799, engineCode: 'M111' } },
            { name: 'C 43 AMG', slug: 'c43-amg', bodyType: 'SEDAN', yearStart: 1997, yearEnd: 2000, powertrain: { fuelType: 'PETROL', powerHp: 306, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 4266, engineCode: 'M113' } }
          ]
        },
        {
          name: 'W203',
          code: 'w203',
          yearStart: 2000,
          yearEnd: 2007,
          trims: [
            { name: 'C 220 CDI', slug: 'c220-cdi', bodyType: 'SEDAN', yearStart: 2000, yearEnd: 2007, powertrain: { fuelType: 'DIESEL', powerHp: 143, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2148, engineCode: 'OM611' } },
            { name: 'C 55 AMG', slug: 'c55-amg', bodyType: 'SEDAN', yearStart: 2004, yearEnd: 2007, powertrain: { fuelType: 'PETROL', powerHp: 367, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5439, engineCode: 'M113' } }
          ]
        },
        {
          name: 'W204',
          code: 'w204',
          yearStart: 2007,
          yearEnd: 2014,
          trims: [
             { name: 'C 63 AMG', slug: 'c63-amg', bodyType: 'SEDAN', yearStart: 2008, yearEnd: 2014, powertrain: { fuelType: 'PETROL', powerHp: 457, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 6208, engineCode: 'M156' } },
             { name: 'C 63 AMG Black Series', slug: 'c63-amg-black-series', bodyType: 'COUPE', yearStart: 2011, yearEnd: 2014, powertrain: { fuelType: 'PETROL', powerHp: 517, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 6208, engineCode: 'M156' } }
          ]
        },
        {
          name: 'W205',
          code: 'w205',
          yearStart: 2014,
          yearEnd: 2021,
          trims: [
             { name: 'C 300', slug: 'c300', bodyType: 'SEDAN', yearStart: 2014, yearEnd: 2021, powertrain: { fuelType: 'PETROL', powerHp: 245, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 1991, engineCode: 'M274' } },
             { name: 'AMG C 63 S', slug: 'amg-c63-s', bodyType: 'SEDAN', yearStart: 2015, yearEnd: 2021, powertrain: { fuelType: 'PETROL', powerHp: 510, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 3982, engineCode: 'M177' } }
          ]
        },
        {
           name: 'W206',
           code: 'w206',
           yearStart: 2021,
           yearEnd: null,
           trims: [
              { name: 'C 220 d', slug: 'c220-d', bodyType: 'SEDAN', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'DIESEL', powerHp: 200, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 1993, engineCode: 'OM654' } },
              { name: 'AMG C 63 S E Performance', slug: 'amg-c63-s-e-performance', bodyType: 'SEDAN', yearStart: 2023, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 680, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1991, engineCode: 'M139' } }
           ]
        }
      ]
    },
    // --- E-Class ---
    {
      name: 'E-Class',
      slug: 'e-class',
      generations: [
        {
          name: 'W210',
          code: 'w210',
          yearStart: 1995,
          yearEnd: 2003,
          trims: [
             { name: 'E 55 AMG', slug: 'e55-amg', bodyType: 'SEDAN', yearStart: 1998, yearEnd: 2002, powertrain: { fuelType: 'PETROL', powerHp: 354, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5439, engineCode: 'M113' } }
          ]
        },
        {
          name: 'W211',
          code: 'w211',
          yearStart: 2002,
          yearEnd: 2009,
          trims: [
             { name: 'E 55 AMG', slug: 'e55-amg', bodyType: 'SEDAN', yearStart: 2003, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 476, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5439, engineCode: 'M113 Supercharged' } },
             { name: 'E 63 AMG', slug: 'e63-amg', bodyType: 'SEDAN', yearStart: 2006, yearEnd: 2009, powertrain: { fuelType: 'PETROL', powerHp: 514, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 6208, engineCode: 'M156' } }
          ]
        },
        {
          name: 'W212',
          code: 'w212',
          yearStart: 2009,
          yearEnd: 2016,
          trims: [
             { name: 'E 250 CDI', slug: 'e250-cdi', bodyType: 'SEDAN', yearStart: 2009, yearEnd: 2016, powertrain: { fuelType: 'DIESEL', powerHp: 204, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2143, engineCode: 'OM651' } },
             { name: 'E 63 AMG S', slug: 'e63-amg-s', bodyType: 'SEDAN', yearStart: 2013, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 585, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 5461, engineCode: 'M157' } }
          ]
        },
        {
           name: 'W213',
           code: 'w213',
           yearStart: 2016,
           yearEnd: 2023,
           trims: [
              { name: 'AMG E 63 S', slug: 'amg-e63-s', bodyType: 'SEDAN', yearStart: 2017, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 612, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3982, engineCode: 'M177' } }
           ]
        },
        {
           name: 'W214',
           code: 'w214',
           yearStart: 2023,
           yearEnd: null,
           trims: [
              { name: 'E 300 e', slug: 'e300-e', bodyType: 'SEDAN', yearStart: 2023, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 313, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 1999, engineCode: 'M254' } }
           ]
        }
      ]
    },
    // --- S-Class ---
    {
       name: 'S-Class',
       slug: 's-class',
       generations: [
         {
           name: 'W140',
           code: 'w140',
           yearStart: 1991,
           yearEnd: 1998,
           trims: [
              { name: 'S 600', slug: 's600', bodyType: 'SEDAN', yearStart: 1993, yearEnd: 1998, powertrain: { fuelType: 'PETROL', powerHp: 394, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5987, engineCode: 'M120' } }
           ]
         },
         {
           name: 'W220',
           code: 'w220',
           yearStart: 1998,
           yearEnd: 2005,
           trims: [
              { name: 'S 55 AMG', slug: 's55-amg', bodyType: 'SEDAN', yearStart: 2002, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 500, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5439, engineCode: 'M113 Supercharged' } }
           ]
         },
         {
            name: 'W221',
            code: 'w221',
            yearStart: 2005,
            yearEnd: 2013,
            trims: [
               { name: 'S 65 AMG', slug: 's65-amg', bodyType: 'SEDAN', yearStart: 2006, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 612, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5980, engineCode: 'M275' } }
            ]
         },
         {
            name: 'W222',
            code: 'w222',
            yearStart: 2013,
            yearEnd: 2020,
            trims: [
               { name: 'S 500', slug: 's500', bodyType: 'SEDAN', yearStart: 2013, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 455, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 4663, engineCode: 'M278' } }
            ]
         },
         {
            name: 'W223',
            code: 'w223',
            yearStart: 2020,
            yearEnd: null,
            trims: [
               { name: 'S 580 e', slug: 's580-e', bodyType: 'SEDAN', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 510, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2999, engineCode: 'M256' } }
            ]
         }
       ]
    },
    // --- G-Class ---
    {
       name: 'G-Class',
       slug: 'g-class',
       generations: [
          {
             name: 'W463',
             code: 'w463',
             yearStart: 1990,
             yearEnd: 2018,
             trims: [
                { name: 'G 55 AMG', slug: 'g55-amg', bodyType: 'SUV', yearStart: 2004, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 476, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 5439, engineCode: 'M113' } },
                { name: 'G 63 AMG', slug: 'g63-amg', bodyType: 'SUV', yearStart: 2012, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 544, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 5461, engineCode: 'M157' } }
             ]
          },
          {
             name: 'W463 (2018)',
             code: 'w463-2',
             yearStart: 2018,
             yearEnd: null,
             trims: [
                { name: 'AMG G 63', slug: 'amg-g63', bodyType: 'SUV', yearStart: 2018, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 585, transmissionType: 'AUTOMATIC', drivetrain: 'FOUR_X_FOUR', displacementCc: 3982, engineCode: 'M177' } }
             ]
          }
       ]
    },
    // --- SL ---
    {
       name: 'SL',
       slug: 'sl',
       generations: [
          {
             name: 'R129',
             code: 'r129',
             yearStart: 1989,
             yearEnd: 2001,
             trims: [
                { name: 'SL 500', slug: 'sl500', bodyType: 'CONVERTIBLE', yearStart: 1990, yearEnd: 1998, powertrain: { fuelType: 'PETROL', powerHp: 326, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 4973, engineCode: 'M119' } }
             ]
          },
          {
             name: 'R230',
             code: 'r230',
             yearStart: 2001,
             yearEnd: 2011,
             trims: [
                { name: 'SL 55 AMG', slug: 'sl55-amg', bodyType: 'CONVERTIBLE', yearStart: 2002, yearEnd: 2008, powertrain: { fuelType: 'PETROL', powerHp: 500, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5439, engineCode: 'M113' } },
                { name: 'SL 65 AMG Black Series', slug: 'sl65-amg-black-series', bodyType: 'COUPE', yearStart: 2008, yearEnd: 2009, powertrain: { fuelType: 'PETROL', powerHp: 670, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 5980, engineCode: 'M275' } }
             ]
          },
          {
             name: 'R232',
             code: 'r232',
             yearStart: 2021,
             yearEnd: null,
             trims: [
                { name: 'AMG SL 63 4MATIC+', slug: 'amg-sl63', bodyType: 'CONVERTIBLE', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 585, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3982, engineCode: 'M177' } }
             ]
          }
       ]
    },
    // --- AMG GT ---
    {
       name: 'AMG GT',
       slug: 'amg-gt',
       generations: [
          {
             name: 'C190',
             code: 'c190',
             yearStart: 2014,
             yearEnd: 2021,
             trims: [
                { name: 'GT S', slug: 'gt-s', bodyType: 'COUPE', yearStart: 2015, yearEnd: 2020, powertrain: { fuelType: 'PETROL', powerHp: 510, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3982, engineCode: 'M178' } },
                { name: 'GT Black Series', slug: 'gt-black-series', bodyType: 'COUPE', yearStart: 2020, yearEnd: 2021, powertrain: { fuelType: 'PETROL', powerHp: 730, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3982, engineCode: 'M178 LS2' } }
             ]
          }
       ]
    },
    // --- EQ Series ---
    {
       name: 'EQC',
       slug: 'eqc',
       generations: [
          {
             name: 'N293',
             code: 'n293',
             yearStart: 2019,
             yearEnd: 2023,
             trims: [
                { name: 'EQC 400 4MATIC', slug: 'eqc-400', bodyType: 'SUV', yearStart: 2019, yearEnd: 2023, powertrain: { fuelType: 'ELECTRIC', powerHp: 408, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    },
    {
       name: 'EQS',
       slug: 'eqs',
       generations: [
          {
             name: 'V297',
             code: 'v297',
             yearStart: 2021,
             yearEnd: null,
             trims: [
                { name: 'EQS 450+', slug: 'eqs-450', bodyType: 'SEDAN', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 333, transmissionType: 'SINGLE_SPEED', drivetrain: 'RWD', isElectric: true } },
                { name: 'AMG EQS 53', slug: 'amg-eqs-53', bodyType: 'SEDAN', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 658, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    }
  ]
};

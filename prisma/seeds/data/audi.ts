import { MakeData } from './types';

export const audiData: MakeData = {
  models: [
    // --- A1 ---
    {
      name: 'A1',
      slug: 'a1',
      generations: [
        {
          name: 'Mk1',
          code: '8x',
          yearStart: 2010,
          yearEnd: 2018,
          trims: [
            { name: '1.4 TFSI', slug: '14-tfsi', bodyType: 'HATCHBACK', yearStart: 2010, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 122, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1390, engineCode: 'CAXA' } },
            { name: 'S1', slug: 's1', bodyType: 'HATCHBACK', yearStart: 2014, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 231, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1984, engineCode: 'CWZA' } }
          ]
        },
        {
          name: 'Mk2',
          code: 'gb',
          yearStart: 2018,
          yearEnd: null,
          trims: [
            { name: '35 TFSI', slug: '35-tfsi', bodyType: 'HATCHBACK', yearStart: 2018, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1498, engineCode: 'DADA' } },
            { name: '40 TFSI', slug: '40-tfsi', bodyType: 'HATCHBACK', yearStart: 2018, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984, engineCode: 'CZPB' } }
          ]
        }
      ]
    },
    // --- A2 ---
    {
      name: 'A2',
      slug: 'a2',
      generations: [
        {
          name: 'Mk1',
          code: '8z',
          yearStart: 1999,
          yearEnd: 2005,
          trims: [
            { name: '1.4', slug: '14', bodyType: 'HATCHBACK', yearStart: 2000, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 75, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1390, engineCode: 'AUA' } },
            { name: '1.2 TDI 3L', slug: '12-tdi-3l', bodyType: 'HATCHBACK', yearStart: 2001, yearEnd: 2005, powertrain: { fuelType: 'DIESEL', powerHp: 61, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 1191, engineCode: 'ANY' } }
          ]
        }
      ]
    },
    // --- A3 ---
    {
      name: 'A3',
      slug: 'a3',
      generations: [
        {
          name: 'Mk1',
          code: '8l',
          yearStart: 1996,
          yearEnd: 2003,
          trims: [
            { name: '1.8T', slug: '18t', bodyType: 'HATCHBACK', yearStart: 1996, yearEnd: 2003, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1781, engineCode: 'AGU' } },
            { name: 'S3', slug: 's3', bodyType: 'HATCHBACK', yearStart: 1999, yearEnd: 2003, powertrain: { fuelType: 'PETROL', powerHp: 210, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1781, engineCode: 'APY' } }
          ]
        },
        {
          name: 'Mk2',
          code: '8p',
          yearStart: 2003,
          yearEnd: 2013,
          trims: [
            { name: '2.0 TFSI', slug: '20-tfsi', bodyType: 'HATCHBACK', yearStart: 2004, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1984, engineCode: 'AXX' } },
            { name: 'RS3', slug: 'rs3', bodyType: 'HATCHBACK', yearStart: 2011, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 340, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 2480, engineCode: 'CEPA' } }
          ]
        },
        {
          name: 'Mk3',
          code: '8v',
          yearStart: 2012,
          yearEnd: 2020,
          trims: [
             { name: 'S3', slug: 's3', bodyType: 'SEDAN', yearStart: 2013, yearEnd: 2020, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984, engineCode: 'CJXC' } },
             { name: 'RS3', slug: 'rs3', bodyType: 'HATCHBACK', yearStart: 2015, yearEnd: 2020, powertrain: { fuelType: 'PETROL', powerHp: 367, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 2480, engineCode: 'CZGB' } },
             { name: 'e-tron', slug: 'e-tron', bodyType: 'HATCHBACK', yearStart: 2014, yearEnd: 2020, powertrain: { fuelType: 'PHEV', powerHp: 204, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1395, engineCode: 'CUKB' } }
          ]
        },
        {
          name: 'Mk4',
          code: '8y',
          yearStart: 2020,
          yearEnd: null,
          trims: [
             { name: 'RS3 Performance', slug: 'rs3-performance', bodyType: 'SEDAN', yearStart: 2022, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 407, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 2480, engineCode: 'DNWC' } }
          ]
        }
      ]
    },
    // --- A4 ---
    {
      name: 'A4',
      slug: 'a4',
      generations: [
        {
          name: 'B5',
          code: '8d',
          yearStart: 1994,
          yearEnd: 2001,
          trims: [
            { name: '1.8T quattro', slug: '18t-quattro', bodyType: 'SEDAN', yearStart: 1995, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 150, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1781, engineCode: 'AEB' } },
            { name: 'RS4 Avant', slug: 'rs4-avant', bodyType: 'WAGON', yearStart: 1999, yearEnd: 2001, powertrain: { fuelType: 'PETROL', powerHp: 380, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 2671, engineCode: 'ASJ' } }
          ]
        },
        {
          name: 'B6',
          code: '8e',
          yearStart: 2000,
          yearEnd: 2006,
          trims: [
             { name: 'S4', slug: 's4', bodyType: 'SEDAN', yearStart: 2003, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 344, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 4163, engineCode: 'BBK' } }
          ]
        },
        {
          name: 'B7',
          code: '8eh',
          yearStart: 2004,
          yearEnd: 2008,
          trims: [
             { name: 'RS4', slug: 'rs4', bodyType: 'SEDAN', yearStart: 2006, yearEnd: 2008, powertrain: { fuelType: 'PETROL', powerHp: 420, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 4163, engineCode: 'BNS' } }
          ]
        },
        {
          name: 'B8',
          code: '8k',
          yearStart: 2008,
          yearEnd: 2016,
          trims: [
             { name: '2.0 TDI', slug: '20-tdi', bodyType: 'WAGON', yearStart: 2008, yearEnd: 2015, powertrain: { fuelType: 'DIESEL', powerHp: 143, transmissionType: 'CVT', drivetrain: 'FWD', displacementCc: 1968, engineCode: 'CAGA' } },
             { name: 'RS4 Avant', slug: 'rs4-avant', bodyType: 'WAGON', yearStart: 2012, yearEnd: 2015, powertrain: { fuelType: 'PETROL', powerHp: 450, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 4163, engineCode: 'CFSA' } }
          ]
        },
        {
          name: 'B9',
          code: '8w',
          yearStart: 2015,
          yearEnd: null,
          trims: [
             { name: '40 TDI', slug: '40-tdi', bodyType: 'SEDAN', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'DIESEL', powerHp: 190, transmissionType: 'DCT', drivetrain: 'FWD', displacementCc: 1968, engineCode: 'DFBA' } },
             { name: 'RS4 Avant', slug: 'rs4-avant', bodyType: 'WAGON', yearStart: 2017, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 450, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2894, engineCode: 'DECA' } }
          ]
        }
      ]
    },
    // --- A5 ---
    {
       name: 'A5',
       slug: 'a5',
       generations: [
         {
           name: 'Mk1',
           code: '8t',
           yearStart: 2007,
           yearEnd: 2016,
           trims: [
             { name: 'RS5', slug: 'rs5', bodyType: 'COUPE', yearStart: 2010, yearEnd: 2015, powertrain: { fuelType: 'PETROL', powerHp: 450, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 4163, engineCode: 'CFSA' } }
           ]
         },
         {
           name: 'Mk2',
           code: 'f5',
           yearStart: 2016,
           yearEnd: null,
           trims: [
             { name: 'S5 Sportback', slug: 's5-sportback', bodyType: 'HATCHBACK', yearStart: 2016, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 354, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2995, engineCode: 'CWGD' } },
             { name: 'RS5', slug: 'rs5', bodyType: 'COUPE', yearStart: 2017, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 450, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2894, engineCode: 'DECA' } }
           ]
         }
       ]
    },
    // --- A6 ---
    {
      name: 'A6',
      slug: 'a6',
      generations: [
        {
          name: 'C5',
          code: '4b',
          yearStart: 1997,
          yearEnd: 2004,
          trims: [
            { name: 'RS6', slug: 'rs6', bodyType: 'SEDAN', yearStart: 2002, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 450, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4172, engineCode: 'BCY' } },
            { name: 'allroad 2.7T', slug: 'allroad-27t', bodyType: 'WAGON', yearStart: 2000, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 250, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2671, engineCode: 'ARE' } }
          ]
        },
        {
          name: 'C6',
          code: '4f',
          yearStart: 2004,
          yearEnd: 2011,
          trims: [
             { name: 'RS6 Avant', slug: 'rs6-avant', bodyType: 'WAGON', yearStart: 2008, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 580, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4991, engineCode: 'BUH' } }
          ]
        },
        {
          name: 'C7',
          code: '4g',
          yearStart: 2011,
          yearEnd: 2018,
          trims: [
             { name: '3.0 BiTDI', slug: '30-bitdi', bodyType: 'WAGON', yearStart: 2011, yearEnd: 2018, powertrain: { fuelType: 'DIESEL', powerHp: 313, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2967, engineCode: 'CGQB' } },
             { name: 'RS6 Avant Performance', slug: 'rs6-avant-performance', bodyType: 'WAGON', yearStart: 2015, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 605, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3993, engineCode: 'CWUC' } }
          ]
        },
        {
          name: 'C8',
          code: '4k',
          yearStart: 2018,
          yearEnd: null,
          trims: [
             { name: 'RS6 Avant', slug: 'rs6-avant', bodyType: 'WAGON', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 600, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3996, engineCode: 'DJPB' } }
          ]
        }
      ]
    },
    // --- A7 ---
    {
       name: 'A7',
       slug: 'a7',
       generations: [
         {
            name: 'Mk1',
            code: '4g8',
            yearStart: 2010,
            yearEnd: 2018,
            trims: [
               { name: 'RS7', slug: 'rs7', bodyType: 'HATCHBACK', yearStart: 2013, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 560, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3993, engineCode: 'CRDB' } }
            ]
         },
         {
            name: 'Mk2',
            code: '4k8',
            yearStart: 2018,
            yearEnd: null,
            trims: [
               { name: 'RS7 Sportback', slug: 'rs7-sportback', bodyType: 'HATCHBACK', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 600, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3996, engineCode: 'DJPB' } }
            ]
         }
       ]
    },
    // --- TT ---
    {
       name: 'TT',
       slug: 'tt',
       generations: [
          {
             name: 'Mk1',
             code: '8n',
             yearStart: 1998,
             yearEnd: 2006,
             trims: [
                { name: '1.8T quattro', slug: '18t-quattro', bodyType: 'COUPE', yearStart: 1998, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 225, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 1781, engineCode: 'BAM' } },
                { name: '3.2 VR6', slug: '32-vr6', bodyType: 'COUPE', yearStart: 2003, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 250, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 3189, engineCode: 'BHE' } }
             ]
          },
          {
             name: 'Mk2',
             code: '8j',
             yearStart: 2006,
             yearEnd: 2014,
             trims: [
                { name: 'TT RS', slug: 'tt-rs', bodyType: 'COUPE', yearStart: 2009, yearEnd: 2014, powertrain: { fuelType: 'PETROL', powerHp: 340, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 2480, engineCode: 'CEPA' } }
             ]
          },
          {
             name: 'Mk3',
             code: '8s',
             yearStart: 2014,
             yearEnd: 2023,
             trims: [
                { name: 'TT RS', slug: 'tt-rs', bodyType: 'COUPE', yearStart: 2016, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 400, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 2480, engineCode: 'DAZA' } }
             ]
          }
       ]
    },
    // --- R8 ---
    {
       name: 'R8',
       slug: 'r8',
       generations: [
          {
             name: 'Type 42',
             code: '42',
             yearStart: 2006,
             yearEnd: 2015,
             trims: [
                { name: '4.2 V8', slug: '42-v8', bodyType: 'COUPE', yearStart: 2006, yearEnd: 2015, powertrain: { fuelType: 'PETROL', powerHp: 420, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 4163, engineCode: 'BYH' } },
                { name: '5.2 V10', slug: '52-v10', bodyType: 'COUPE', yearStart: 2009, yearEnd: 2015, powertrain: { fuelType: 'PETROL', powerHp: 525, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 5204, engineCode: 'BUJ' } }
             ]
          },
          {
             name: 'Type 4S',
             code: '4s',
             yearStart: 2015,
             yearEnd: null,
             trims: [
                { name: 'V10 performance', slug: 'v10-performance', bodyType: 'COUPE', yearStart: 2018, yearEnd: 2023, powertrain: { fuelType: 'PETROL', powerHp: 620, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 5204, engineCode: 'DKAA' } }
             ]
          }
       ]
    },
    // --- Q5 ---
    {
       name: 'Q5',
       slug: 'q5',
       generations: [
          {
             name: 'Mk1',
             code: '8r',
             yearStart: 2008,
             yearEnd: 2017,
             trims: [
                { name: 'SQ5 TDI', slug: 'sq5-tdi', bodyType: 'SUV', yearStart: 2012, yearEnd: 2017, powertrain: { fuelType: 'DIESEL', powerHp: 313, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2967, engineCode: 'CGQB' } }
             ]
          },
          {
             name: 'Mk2',
             code: 'fy',
             yearStart: 2017,
             yearEnd: null,
             trims: [
                { name: '55 TFSI e', slug: '55-tfsi-e', bodyType: 'SUV', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 367, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 1984, engineCode: 'DLGA' } },
                { name: 'SQ5', slug: 'sq5', bodyType: 'SUV', yearStart: 2017, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 354, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2995, engineCode: 'CWGD' } }
             ]
          }
       ]
    },
    // --- Q7 ---
    {
        name: 'Q7',
        slug: 'q7',
        generations: [
            {
               name: 'Mk1',
               code: '4l',
               yearStart: 2005,
               yearEnd: 2015,
               trims: [
                   { name: 'V12 TDI', slug: 'v12-tdi', bodyType: 'SUV', yearStart: 2008, yearEnd: 2012, powertrain: { fuelType: 'DIESEL', powerHp: 500, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 5934, engineCode: 'CCGA' } }
               ]
            },
            {
               name: 'Mk2',
               code: '4m',
               yearStart: 2015,
               yearEnd: null,
               trims: [
                   { name: 'SQ7', slug: 'sq7', bodyType: 'SUV', yearStart: 2016, yearEnd: null, powertrain: { fuelType: 'DIESEL', powerHp: 435, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3956, engineCode: 'CZAC' } }
               ]
            }
        ]
    },
    // --- E-TRON GT ---
    {
        name: 'e-tron GT',
        slug: 'e-tron-gt',
        generations: [
            {
                name: '1st Gen',
                code: 'fw',
                yearStart: 2020,
                yearEnd: null,
                trims: [
                    { name: 'quattro', slug: 'quattro', bodyType: 'SEDAN', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 476, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } },
                    { name: 'RS e-tron GT', slug: 'rs-e-tron-gt', bodyType: 'SEDAN', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 598, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
                ]
            }
        ]
    }
  ]
};

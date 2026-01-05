import { MakeData } from './types';

export const volvoData: MakeData = {
  models: [
    // --- S40 ---
    {
      name: 'S40',
      slug: 's40',
      generations: [
        {
          name: 'Gen 1',
          code: 'vs',
          yearStart: 1995,
          yearEnd: 2004,
          trims: [
            { name: '2.0T', slug: '20t', bodyType: 'SEDAN', yearStart: 1997, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 160, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1948, engineCode: 'B4204T' } }
          ]
        },
        {
          name: 'Gen 2',
          code: 'ms',
          yearStart: 2004,
          yearEnd: 2012,
          trims: [
             { name: 'T5 AWD', slug: 't5-awd', bodyType: 'SEDAN', yearStart: 2004, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 220, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 2521, engineCode: 'B5254T3' } }
          ]
        }
      ]
    },
    // --- S60 ---
    {
      name: 'S60',
      slug: 's60',
      generations: [
        {
          name: 'P2',
          code: 'p2',
          yearStart: 2000,
          yearEnd: 2009,
          trims: [
             { name: 'S60 R', slug: 's60-r', bodyType: 'SEDAN', yearStart: 2003, yearEnd: 2007, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2521, engineCode: 'B5254T4' } }
          ]
        },
        {
          name: 'P3',
          code: 'p3',
          yearStart: 2010,
          yearEnd: 2018,
          trims: [
             { name: 'T6 AWD', slug: 't6-awd', bodyType: 'SEDAN', yearStart: 2010, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 304, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2953, engineCode: 'B6304T4' } },
             { name: 'Polestar', slug: 'polestar', bodyType: 'SEDAN', yearStart: 2016, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 367, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T43' } }
          ]
        },
        {
           name: 'SPA',
           code: 'spa',
           yearStart: 2019,
           yearEnd: null,
           trims: [
              { name: 'T8 Twin Engine', slug: 't8-twin-engine', bodyType: 'SEDAN', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 390, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T34' } }
           ]
        }
      ]
    },
    // --- S80 ---
    {
       name: 'S80',
       slug: 's80',
       generations: [
         {
            name: 'Gen 1',
            code: 'ts',
            yearStart: 1998,
            yearEnd: 2006,
            trims: [
               { name: 'T6', slug: 't6', bodyType: 'SEDAN', yearStart: 1998, yearEnd: 2006, powertrain: { fuelType: 'PETROL', powerHp: 272, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2783, engineCode: 'B6284T' } }
            ]
         },
         {
            name: 'Gen 2',
            code: 'as',
            yearStart: 2006,
            yearEnd: 2016,
            trims: [
               { name: 'V8 AWD', slug: 'v8-awd', bodyType: 'SEDAN', yearStart: 2006, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 315, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4414, engineCode: 'B8444S' } }
            ]
         }
       ]
    },
    // --- S90 ---
    {
       name: 'S90',
       slug: 's90',
       generations: [
          {
             name: '960',
             code: '960',
             yearStart: 1996,
             yearEnd: 1998,
             trims: [
                { name: '3.0 24V', slug: '30-24v', bodyType: 'SEDAN', yearStart: 1996, yearEnd: 1998, powertrain: { fuelType: 'PETROL', powerHp: 204, transmissionType: 'AUTOMATIC', drivetrain: 'RWD', displacementCc: 2922, engineCode: 'B6304S' } }
             ]
          },
          {
             name: 'SPA',
             code: 'spa',
             yearStart: 2016,
             yearEnd: null,
             trims: [
                { name: 'T8 AWD Recharge', slug: 't8-awd-recharge', bodyType: 'SEDAN', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 455, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T56' } }
             ]
          }
       ]
    },
    // --- V40 ---
    {
       name: 'V40',
       slug: 'v40',
       generations: [
          {
             name: 'Gen 1',
             code: 'vw',
             yearStart: 1995,
             yearEnd: 2004,
             trims: [
                { name: '1.9 T4', slug: '19-t4', bodyType: 'WAGON', yearStart: 1997, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 200, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 1855, engineCode: 'B4194T' } }
             ]
          },
          {
             name: 'Gen 2',
             code: '526',
             yearStart: 2012,
             yearEnd: 2019,
             trims: [
                { name: 'T5', slug: 't5', bodyType: 'HATCHBACK', yearStart: 2013, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 245, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 1969, engineCode: 'B4204T11' } }
             ]
          }
       ]
    },
    // --- V50 ---
    {
       name: 'V50',
       slug: 'v50',
       generations: [
          {
             name: 'Gen 1',
             code: 'mw',
             yearStart: 2004,
             yearEnd: 2012,
             trims: [
                { name: 'T5 AWD', slug: 't5-awd', bodyType: 'WAGON', yearStart: 2004, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 220, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2521, engineCode: 'B5254T3' } }
             ]
          }
       ]
    },
    // --- V60 ---
    {
       name: 'V60',
       slug: 'v60',
       generations: [
          {
             name: 'P3',
             code: 'p3',
             yearStart: 2010,
             yearEnd: 2018,
             trims: [
                { name: 'D6 Plug-in Hybrid', slug: 'd6-phev', bodyType: 'WAGON', yearStart: 2012, yearEnd: 2018, powertrain: { fuelType: 'PHEV', powerHp: 280, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2400, engineCode: 'D82PHEV' } },
                { name: 'Polestar', slug: 'polestar', bodyType: 'WAGON', yearStart: 2014, yearEnd: 2018, powertrain: { fuelType: 'PETROL', powerHp: 367, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T43' } }
             ]
          },
          {
             name: 'SPA',
             code: 'spa',
             yearStart: 2018,
             yearEnd: null,
             trims: [
                { name: 'T8 Polestar Engineered', slug: 't8-polestar', bodyType: 'WAGON', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 455, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T56' } }
             ]
          }
       ]
    },
    // --- V70 ---
    {
       name: 'V70',
       slug: 'v70',
       generations: [
          {
             name: 'Gen 1',
             code: 'p80',
             yearStart: 1996,
             yearEnd: 2000,
             trims: [
                { name: 'V70 R AWD', slug: 'v70-r-awd', bodyType: 'WAGON', yearStart: 1997, yearEnd: 2000, powertrain: { fuelType: 'PETROL', powerHp: 250, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2319, engineCode: 'B5234T4' } }
             ]
          },
          {
             name: 'Gen 2',
             code: 'p2',
             yearStart: 2000,
             yearEnd: 2007,
             trims: [
                { name: 'V70 R', slug: 'v70-r', bodyType: 'WAGON', yearStart: 2003, yearEnd: 2007, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2521, engineCode: 'B5254T4' } }
             ]
          },
          {
             name: 'Gen 3',
             code: 'p3',
             yearStart: 2007,
             yearEnd: 2016,
             trims: [
                { name: 'T6 AWD', slug: 't6-awd', bodyType: 'WAGON', yearStart: 2007, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 304, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2953, engineCode: 'B6304T4' } }
             ]
          }
       ]
    },
    // --- XC40 ---
    {
       name: 'XC40',
       slug: 'xc40',
       generations: [
          {
             name: 'Gen 1',
             code: 'cma',
             yearStart: 2017,
             yearEnd: null,
             trims: [
                { name: 'T5 AWD', slug: 't5-awd', bodyType: 'SUV', yearStart: 2017, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 247, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T18' } },
                { name: 'Recharge Twin', slug: 'recharge-twin', bodyType: 'SUV', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 408, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- XC60 ---
    {
       name: 'XC60',
       slug: 'xc60',
       generations: [
          {
             name: 'Gen 1',
             code: 'p3',
             yearStart: 2008,
             yearEnd: 2017,
             trims: [
                { name: 'T6 AWD', slug: 't6-awd', bodyType: 'SUV', yearStart: 2010, yearEnd: 2017, powertrain: { fuelType: 'PETROL', powerHp: 304, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 2953, engineCode: 'B6304T4' } }
             ]
          },
          {
             name: 'Gen 2',
             code: 'spa',
             yearStart: 2017,
             yearEnd: null,
             trims: [
                { name: 'T8 AWD Recharge', slug: 't8-awd-recharge', bodyType: 'SUV', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 455, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T56' } }
             ]
          }
       ]
    },
    // --- XC90 ---
    {
       name: 'XC90',
       slug: 'xc90',
       generations: [
          {
             name: 'Gen 1',
             code: 'p2',
             yearStart: 2002,
             yearEnd: 2014,
             trims: [
                { name: 'V8', slug: 'v8', bodyType: 'SUV', yearStart: 2005, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 315, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4414, engineCode: 'B8444S' } }
             ]
          },
          {
             name: 'Gen 2',
             code: 'spa',
             yearStart: 2015,
             yearEnd: null,
             trims: [
                { name: 'T8 Twin Engine', slug: 't8-twin-engine', bodyType: 'SUV', yearStart: 2015, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 407, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 1969, engineCode: 'B4204T35' } }
             ]
          }
       ]
    },
    // --- C30 ---
    {
       name: 'C30',
       slug: 'c30',
       generations: [
          {
             name: 'Gen 1',
             code: 'p1',
             yearStart: 2006,
             yearEnd: 2013,
             trims: [
                { name: 'T5', slug: 't5', bodyType: 'HATCHBACK', yearStart: 2006, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 230, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2521, engineCode: 'B5254T7' } }
             ]
          }
       ]
    },
    // --- C40 ---
    {
       name: 'C40',
       slug: 'c40',
       generations: [
          {
             name: 'Recharge',
             code: 'recharge',
             yearStart: 2021,
             yearEnd: null,
             trims: [
                { name: 'Recharge Twin', slug: 'recharge-twin', bodyType: 'SUV', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 408, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- C70 ---
    {
       name: 'C70',
       slug: 'c70',
       generations: [
          {
             name: 'Gen 1',
             code: 'gen1',
             yearStart: 1996,
             yearEnd: 2005,
             trims: [
                { name: '2.3 T5', slug: '23-t5', bodyType: 'CONVERTIBLE', yearStart: 1998, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 240, transmissionType: 'MANUAL', drivetrain: 'FWD', displacementCc: 2319, engineCode: 'B5234T3' } }
             ]
          },
          {
             name: 'Gen 2',
             code: 'gen2',
             yearStart: 2006,
             yearEnd: 2013,
             trims: [
                { name: 'T5', slug: 't5', bodyType: 'CONVERTIBLE', yearStart: 2006, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 220, transmissionType: 'AUTOMATIC', drivetrain: 'FWD', displacementCc: 2521, engineCode: 'B5254T3' } }
             ]
          }
       ]
    },
    // --- EX30 ---
    {
       name: 'EX30',
       slug: 'ex30',
       generations: [
          {
             name: 'Gen 1',
             code: 'ex30',
             yearStart: 2023,
             yearEnd: null,
             trims: [
                { name: 'Twin Motor Performance', slug: 'twin-motor', bodyType: 'SUV', yearStart: 2023, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 428, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- EX90 ---
    {
       name: 'EX90',
       slug: 'ex90',
       generations: [
          {
             name: 'Gen 1',
             code: 'ex90',
             yearStart: 2024,
             yearEnd: null,
             trims: [
                { name: 'Twin Motor Performance', slug: 'twin-motor', bodyType: 'SUV', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 517, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    }
  ]
};

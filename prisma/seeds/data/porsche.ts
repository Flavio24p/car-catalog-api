import { MakeData } from './types';

export const porscheData: MakeData = {
  models: [
    // --- 911 ---
    {
      name: '911',
      slug: '911',
      generations: [
        {
          name: '993',
          code: '993',
          yearStart: 1994,
          yearEnd: 1998,
          trims: [
            { name: 'Carrera', slug: 'carrera', bodyType: 'COUPE', yearStart: 1994, yearEnd: 1998, powertrain: { fuelType: 'PETROL', powerHp: 272, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3600, engineCode: 'M64/05' } },
            { name: 'Turbo', slug: 'turbo', bodyType: 'COUPE', yearStart: 1995, yearEnd: 1998, powertrain: { fuelType: 'PETROL', powerHp: 408, transmissionType: 'MANUAL', drivetrain: 'AWD', displacementCc: 3600, engineCode: 'M64/60' } },
            { name: 'GT2', slug: 'gt2', bodyType: 'COUPE', yearStart: 1995, yearEnd: 1998, powertrain: { fuelType: 'PETROL', powerHp: 430, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3600, engineCode: 'M64/60R' } }
          ]
        },
        {
          name: '996',
          code: '996',
          yearStart: 1997,
          yearEnd: 2006,
          trims: [
            { name: 'Carrera', slug: 'carrera', bodyType: 'COUPE', yearStart: 1997, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 300, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3387, engineCode: 'M96/01' } },
            { name: 'GT3', slug: 'gt3', bodyType: 'COUPE', yearStart: 1999, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 360, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3600, engineCode: 'M96/76' } },
            { name: 'GT2', slug: 'gt2', bodyType: 'COUPE', yearStart: 2001, yearEnd: 2005, powertrain: { fuelType: 'PETROL', powerHp: 462, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3600, engineCode: 'M96/70S' } }
          ]
        },
        {
          name: '997',
          code: '997',
          yearStart: 2004,
          yearEnd: 2012,
          trims: [
             { name: 'Carrera S', slug: 'carrera-s', bodyType: 'COUPE', yearStart: 2004, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 355, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3824, engineCode: 'M97/01' } },
             { name: 'Turbo', slug: 'turbo', bodyType: 'COUPE', yearStart: 2006, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 480, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3600, engineCode: 'M97/70' } },
             { name: 'GT3 RS 4.0', slug: 'gt3-rs-40', bodyType: 'COUPE', yearStart: 2011, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 500, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3996, engineCode: 'M97/77' } }
          ]
        },
        {
          name: '991',
          code: '991',
          yearStart: 2011,
          yearEnd: 2019,
          trims: [
             { name: 'Carrera S', slug: 'carrera-s', bodyType: 'COUPE', yearStart: 2011, yearEnd: 2015, powertrain: { fuelType: 'PETROL', powerHp: 400, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3800, engineCode: 'MA1/03' } },
             { name: 'GT3 RS', slug: 'gt3-rs', bodyType: 'COUPE', yearStart: 2015, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 500, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3996, engineCode: 'MA1/76' } },
             { name: 'GT2 RS', slug: 'gt2-rs', bodyType: 'COUPE', yearStart: 2017, yearEnd: 2019, powertrain: { fuelType: 'PETROL', powerHp: 700, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3800, engineCode: 'MDH.NA' } }
          ]
        },
        {
           name: '992',
           code: '992',
           yearStart: 2019,
           yearEnd: null,
           trims: [
              { name: 'Carrera 4S', slug: 'carrera-4s', bodyType: 'COUPE', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 450, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 2981, engineCode: 'DKK' } },
              { name: 'Turbo S', slug: 'turbo-s', bodyType: 'COUPE', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 650, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 3745, engineCode: 'DZH' } },
              { name: 'GT3 RS', slug: 'gt3-rs', bodyType: 'COUPE', yearStart: 2022, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 525, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3996, engineCode: 'D9M' } }
           ]
        }
      ]
    },
    // --- Boxster ---
    {
       name: 'Boxster',
       slug: 'boxster',
       generations: [
         {
           name: '986',
           code: '986',
           yearStart: 1996,
           yearEnd: 2004,
           trims: [
              { name: 'S', slug: 's', bodyType: 'CONVERTIBLE', yearStart: 1999, yearEnd: 2004, powertrain: { fuelType: 'PETROL', powerHp: 252, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3179, engineCode: 'M96/21' } }
           ]
         },
         {
            name: '987',
            code: '987',
            yearStart: 2004,
            yearEnd: 2012,
            trims: [
               { name: 'S', slug: 's', bodyType: 'CONVERTIBLE', yearStart: 2005, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 295, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3387, engineCode: 'M97/21' } },
               { name: 'Spyder', slug: 'spyder', bodyType: 'CONVERTIBLE', yearStart: 2010, yearEnd: 2012, powertrain: { fuelType: 'PETROL', powerHp: 320, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3436, engineCode: 'M97/22' } }
            ]
         },
         {
            name: '981',
            code: '981',
            yearStart: 2012,
            yearEnd: 2016,
            trims: [
               { name: 'GTS', slug: 'gts', bodyType: 'CONVERTIBLE', yearStart: 2014, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 330, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3436, engineCode: 'MA1/23' } }
            ]
         }
       ]
    },
    // --- Cayman ---
    {
       name: 'Cayman',
       slug: 'cayman',
       generations: [
          {
             name: '987',
             code: '987c',
             yearStart: 2005,
             yearEnd: 2013,
             trims: [
                { name: 'S', slug: 's', bodyType: 'COUPE', yearStart: 2005, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 295, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3387, engineCode: 'M97/21' } },
                { name: 'R', slug: 'r', bodyType: 'COUPE', yearStart: 2010, yearEnd: 2013, powertrain: { fuelType: 'PETROL', powerHp: 330, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3436, engineCode: 'M97/22' } }
             ]
          },
          {
             name: '981',
             code: '981c',
             yearStart: 2013,
             yearEnd: 2016,
             trims: [
                { name: 'GT4', slug: 'gt4', bodyType: 'COUPE', yearStart: 2015, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 385, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3800, engineCode: 'MA1/24' } }
             ]
          }
       ]
    },
    // --- 718 ---
    {
       name: '718',
       slug: '718',
       generations: [
          {
             name: '982',
             code: '982',
             yearStart: 2016,
             yearEnd: null,
             trims: [
                { name: 'Cayman S', slug: 'cayman-s', bodyType: 'COUPE', yearStart: 2016, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 350, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 2497, engineCode: 'DDN' } },
                { name: 'Boxster GTS 4.0', slug: 'boxster-gts-40', bodyType: 'CONVERTIBLE', yearStart: 2020, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 400, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 3995, engineCode: 'DLA' } },
                { name: 'Cayman GT4 RS', slug: 'cayman-gt4-rs', bodyType: 'COUPE', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 500, transmissionType: 'DCT', drivetrain: 'RWD', displacementCc: 3996, engineCode: 'MDH' } }
             ]
          }
       ]
    },
    // --- Cayenne ---
    {
       name: 'Cayenne',
       slug: 'cayenne',
       generations: [
          {
             name: '9PA',
             code: '9pa',
             yearStart: 2002,
             yearEnd: 2010,
             trims: [
                { name: 'Turbo S', slug: 'turbo-s', bodyType: 'SUV', yearStart: 2006, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 521, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4511, engineCode: 'M48/50' } },
                { name: 'GTS', slug: 'gts', bodyType: 'SUV', yearStart: 2007, yearEnd: 2010, powertrain: { fuelType: 'PETROL', powerHp: 405, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4806, engineCode: 'M48/01' } }
             ]
          },
          {
             name: '92A',
             code: '92a',
             yearStart: 2010,
             yearEnd: 2017,
             trims: [
                { name: 'S Diesel', slug: 's-diesel', bodyType: 'SUV', yearStart: 2012, yearEnd: 2017, powertrain: { fuelType: 'DIESEL', powerHp: 382, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 4134, engineCode: 'MCU.DB' } }
             ]
          },
          {
             name: '9YA',
             code: '9ya',
             yearStart: 2017,
             yearEnd: null,
             trims: [
                { name: 'Turbo GT', slug: 'turbo-gt', bodyType: 'SUV', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'PETROL', powerHp: 640, transmissionType: 'AUTOMATIC', drivetrain: 'AWD', displacementCc: 3996, engineCode: 'DWN' } }
             ]
          }
       ]
    },
    // --- Macan ---
    {
       name: 'Macan',
       slug: 'macan',
       generations: [
          {
             name: '95B',
             code: '95b',
             yearStart: 2014,
             yearEnd: 2024,
             trims: [
                { name: 'GTS', slug: 'gts', bodyType: 'SUV', yearStart: 2016, yearEnd: 2024, powertrain: { fuelType: 'PETROL', powerHp: 360, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 2997, engineCode: 'MDC.NA' } },
                { name: 'Turbo', slug: 'turbo', bodyType: 'SUV', yearStart: 2019, yearEnd: 2024, powertrain: { fuelType: 'PETROL', powerHp: 440, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 2894, engineCode: 'DGR' } }
             ]
          },
          {
             name: 'Electric',
             code: 'electric',
             yearStart: 2024,
             yearEnd: null,
             trims: [
                { name: 'Turbo Electric', slug: 'turbo-electric', bodyType: 'SUV', yearStart: 2024, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 639, transmissionType: 'SINGLE_SPEED', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- Panamera ---
    {
       name: 'Panamera',
       slug: 'panamera',
       generations: [
          {
             name: '970',
             code: '970',
             yearStart: 2009,
             yearEnd: 2016,
             trims: [
                { name: 'Turbo S', slug: 'turbo-s', bodyType: 'HATCHBACK', yearStart: 2011, yearEnd: 2016, powertrain: { fuelType: 'PETROL', powerHp: 550, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 4806, engineCode: 'M48/70' } }
             ]
          },
          {
             name: '971',
             code: '971',
             yearStart: 2016,
             yearEnd: 2023,
             trims: [
                { name: 'Turbo S E-Hybrid', slug: 'turbo-s-e-hybrid', bodyType: 'HATCHBACK', yearStart: 2017, yearEnd: 2023, powertrain: { fuelType: 'PHEV', powerHp: 680, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 3996, engineCode: 'MVD' } }
             ]
          },
          {
             name: '972',
             code: '972',
             yearStart: 2023,
             yearEnd: null,
             trims: [
                { name: 'Turbo E-Hybrid', slug: 'turbo-e-hybrid', bodyType: 'HATCHBACK', yearStart: 2023, yearEnd: null, powertrain: { fuelType: 'PHEV', powerHp: 680, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 3996, engineCode: 'DWB' } }
             ]
          }
       ]
    },
    // --- Taycan ---
    {
       name: 'Taycan',
       slug: 'taycan',
       generations: [
          {
             name: 'Y1A',
             code: 'y1a',
             yearStart: 2019,
             yearEnd: null,
             trims: [
                { name: 'Turbo S', slug: 'turbo-s', bodyType: 'SEDAN', yearStart: 2019, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 761, transmissionType: 'DCT', drivetrain: 'AWD', isElectric: true } },
                { name: 'Cross Turismo 4S', slug: 'cross-turismo-4s', bodyType: 'WAGON', yearStart: 2021, yearEnd: null, powertrain: { fuelType: 'ELECTRIC', powerHp: 571, transmissionType: 'DCT', drivetrain: 'AWD', isElectric: true } }
             ]
          }
       ]
    },
    // --- Hypercars ---
    {
       name: 'Carrera GT',
       slug: 'carrera-gt',
       generations: [
          {
             name: '980',
             code: '980',
             yearStart: 2003,
             yearEnd: 2007,
             trims: [
                { name: '5.7 V10', slug: '57-v10', bodyType: 'CONVERTIBLE', yearStart: 2003, yearEnd: 2007, powertrain: { fuelType: 'PETROL', powerHp: 612, transmissionType: 'MANUAL', drivetrain: 'RWD', displacementCc: 5733, engineCode: 'M80/01' } }
             ]
          }
       ]
    },
    {
       name: '918 Spyder',
       slug: '918-spyder',
       generations: [
          {
             name: '918',
             code: '918',
             yearStart: 2013,
             yearEnd: 2015,
             trims: [
                { name: 'Weissach Package', slug: 'weissach-package', bodyType: 'CONVERTIBLE', yearStart: 2013, yearEnd: 2015, powertrain: { fuelType: 'PHEV', powerHp: 887, transmissionType: 'DCT', drivetrain: 'AWD', displacementCc: 4593, engineCode: 'M18.00' } }
             ]
          }
       ]
    }
  ]
};

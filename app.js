
const cars = [
  {
    id: 1,
    brand: "Jeep",
    model: "Compass",
    shape: "suv-mid",
    category: "SUV",
    color: "#1e3a5f",
    image2d: "assets/compass.jpg",
    trunk: "476 litros",
    description: "Um dos SUVs médios mais vendidos do Brasil, combinando acabamento refinado, pacote completo de assistência à condução e motor turbo.",
    versions: [
      {
        name: "Longitude T270",
        year: 2026,
        engine: "1.3 Turbo Flex T270",
        power: "185 cv",
        torque: "27,5 kgfm",
        torqueValue: 27.5,
        topSpeed: "206 km/h",
        topSpeedValue: 206,
        wheelbase: "2.636 mm",
        wheelbaseValue: 2636,
        drivetrain: "Dianteira (4x2)",
        transmission: "Automático 6 marchas",
        acceleration: "8,8 s (0-100 km/h)",
        consumption: "10,4 km/l (G) cidade",
        consumptionValue: 10.4,
        price: "R$ 192.990",
        priceValue: 192990,
        maintenance: "R$ 4.800 / ano",
        maintenanceValue: 4800
      },
      {
        name: "Overland Hurricane 4x4",
        year: 2026,
        engine: "2.0 Turbo Gasolina",
        power: "272 cv",
        torque: "40,8 kgfm",
        torqueValue: 40.8,
        topSpeed: "228 km/h",
        topSpeedValue: 228,
        wheelbase: "2.636 mm",
        wheelbaseValue: 2636,
        drivetrain: "Integral (4x4)",
        transmission: "Automático 9 marchas",
        acceleration: "6,3 s (0-100 km/h)",
        consumption: "8,3 km/l (G) cidade",
        consumptionValue: 8.3,
        price: "R$ 266.990",
        priceValue: 266990,
        maintenance: "R$ 6.400 / ano",
        maintenanceValue: 6400
      },
      {
        name: "Sport T270",
        year: 2025,
        engine: "1.3 Turbo Flex T270",
        power: "185 cv",
        torque: "27,5 kgfm",
        torqueValue: 27.5,
        topSpeed: "205 km/h",
        topSpeedValue: 205,
        wheelbase: "2.636 mm",
        wheelbaseValue: 2636,
        drivetrain: "Dianteira (4x2)",
        transmission: "Automático 6 marchas",
        acceleration: "8,9 s (0-100 km/h)",
        consumption: "10,4 km/l (G) cidade",
        consumptionValue: 10.4,
        price: "R$ 174.990",
        priceValue: 174990,
        maintenance: "R$ 4.500 / ano",
        maintenanceValue: 4500
      }
    ]
  },
  {
    id: 2,
    brand: "Toyota",
    model: "Corolla",
    shape: "sedan",
    category: "Sedan",
    color: "#cbd5e1",
    image2d: "assets/toyota_corolla-altis_brochure_218_720x430px.png",
    trunk: "470 litros",
    description: "Referência em confiabilidade e economia de combustível no segmento de sedans médios, com sistema híbrido flex pioneiro no mercado brasileiro.",
    versions: [
      {
        name: "Altis Hybrid Premium",
        year: 2026,
        engine: "1.8 Híbrido Flex",
        power: "122 cv",
        torque: "16,6 kgfm",
        torqueValue: 16.6,
        topSpeed: "180 km/h",
        topSpeedValue: 180,
        wheelbase: "2.700 mm",
        wheelbaseValue: 2700,
        drivetrain: "Dianteira (FWD)",
        transmission: "e-CVT",
        acceleration: "11,0 s (0-100 km/h)",
        consumption: "18,5 km/l (G) cidade",
        consumptionValue: 18.5,
        price: "R$ 198.890",
        priceValue: 198890,
        maintenance: "R$ 3.600 / ano",
        maintenanceValue: 3600
      },
      {
        name: "GR-Sport 2.0",
        year: 2026,
        engine: "2.0 Dynamic Force Flex",
        power: "175 cv",
        torque: "21,3 kgfm",
        torqueValue: 21.3,
        topSpeed: "205 km/h",
        topSpeedValue: 205,
        wheelbase: "2.700 mm",
        wheelbaseValue: 2700,
        drivetrain: "Dianteira (FWD)",
        transmission: "Direct Shift CVT 10m",
        acceleration: "9,2 s (0-100 km/h)",
        consumption: "11,9 km/l (G) cidade",
        consumptionValue: 11.9,
        price: "R$ 188.590",
        priceValue: 188590,
        maintenance: "R$ 3.900 / ano",
        maintenanceValue: 3900
      },
      {
        name: "XEi 2.0",
        year: 2025,
        engine: "2.0 Dynamic Force Flex",
        power: "175 cv",
        torque: "21,3 kgfm",
        torqueValue: 21.3,
        topSpeed: "205 km/h",
        topSpeedValue: 205,
        wheelbase: "2.700 mm",
        wheelbaseValue: 2700,
        drivetrain: "Dianteira (FWD)",
        transmission: "Direct Shift CVT 10m",
        acceleration: "9,2 s (0-100 km/h)",
        consumption: "11,9 km/l (G) cidade",
        consumptionValue: 11.9,
        price: "R$ 158.990",
        priceValue: 158990,
        maintenance: "R$ 3.500 / ano",
        maintenanceValue: 3500
      }
    ]
  },
  {
    id: 3,
    brand: "BYD",
    model: "Dolphin",
    shape: "electric-hatch",
    category: "Elétrico",
    color: "#06b6d4",
    image2d: "assets/byd (2).jfif",
    trunk: "345 litros",
    description: "Hatchback 100% elétrico que popularizou os veículos a bateria no Brasil, com central multimídia giratória, teto panorâmico e recarga rápida.",
    versions: [
      {
        name: "Plus (60,5 kWh)",
        year: 2026,
        engine: "Elétrico Dianteiro",
        power: "204 cv",
        torque: "31,6 kgfm",
        torqueValue: 31.6,
        topSpeed: "160 km/h",
        topSpeedValue: 160,
        wheelbase: "2.700 mm",
        wheelbaseValue: 2700,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 1 marcha",
        acceleration: "7,0 s (0-100 km/h)",
        consumption: "330 km / 5,4 km/kWh",
        consumptionValue: 22.0,
        price: "R$ 179.800",
        priceValue: 179800,
        maintenance: "R$ 2.100 / ano",
        maintenanceValue: 2100
      },
      {
        name: "GS (44,9 kWh)",
        year: 2025,
        engine: "Elétrico Dianteiro",
        power: "95 cv",
        torque: "18,3 kgfm",
        torqueValue: 18.3,
        topSpeed: "150 km/h",
        topSpeedValue: 150,
        wheelbase: "2.700 mm",
        wheelbaseValue: 2700,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 1 marcha",
        acceleration: "10,9 s (0-100 km/h)",
        consumption: "291 km / 6,4 km/kWh",
        consumptionValue: 24.5,
        price: "R$ 159.800",
        priceValue: 159800,
        maintenance: "R$ 1.900 / ano",
        maintenanceValue: 1900
      }
    ]
  },
  {
    id: 4,
    brand: "Porsche",
    model: "911",
    shape: "porsche",
    category: "Esportivo",
    color: "#dc2626",
    image2d: "assets/porsche-911.webp",
    trunk: "135 litros",
    description: "Ícone dos esportivos mundiais, entrega dirigibilidade precisa, motor traseiro biturbo e desempenho de pista com conforto para uso diário.",
    versions: [
      {
        name: "Carrera",
        year: 2026,
        engine: "3.0 Boxer Biturbo",
        power: "394 cv",
        torque: "45,9 kgfm",
        torqueValue: 45.9,
        topSpeed: "294 km/h",
        topSpeedValue: 294,
        wheelbase: "2.450 mm",
        wheelbaseValue: 2450,
        drivetrain: "Traseira (RWD)",
        transmission: "PDK 8 marchas",
        acceleration: "3,9 s (0-100 km/h)",
        consumption: "7,8 km/l (G) cidade",
        consumptionValue: 7.8,
        price: "R$ 868.000",
        priceValue: 868000,
        maintenance: "R$ 18.500 / ano",
        maintenanceValue: 18500
      },
      {
        name: "Carrera GTS T-Hybrid",
        year: 2026,
        engine: "3.6 Boxer Turbo Híbrido",
        power: "541 cv",
        torque: "62,2 kgfm",
        torqueValue: 62.2,
        topSpeed: "312 km/h",
        topSpeedValue: 312,
        wheelbase: "2.450 mm",
        wheelbaseValue: 2450,
        drivetrain: "Traseira (RWD)",
        transmission: "PDK 8 marchas",
        acceleration: "3,0 s (0-100 km/h)",
        consumption: "7,4 km/l (G) cidade",
        consumptionValue: 7.4,
        price: "R$ 1.120.000",
        priceValue: 1120000,
        maintenance: "R$ 24.000 / ano",
        maintenanceValue: 24000
      }
    ]
  },
  {
    id: 5,
    brand: "Volkswagen",
    model: "Nivus",
    shape: "suv-coupe",
    category: "SUV",
    color: "#475569",
    image2d: "assets/nivus.jpg",
    trunk: "415 litros",
    description: "SUV cupê compacto projetado no Brasil, com visual esportivo, painel digital configurável e ótimo espaço de porta-malas.",
    versions: [
      {
        name: "Highline 200 TSI",
        year: 2026,
        engine: "1.0 200 TSI Flex",
        power: "128 cv",
        torque: "20,4 kgfm",
        torqueValue: 20.4,
        topSpeed: "192 km/h",
        topSpeedValue: 192,
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "9,9 s (0-100 km/h)",
        consumption: "12,1 km/l (G) cidade",
        consumptionValue: 12.1,
        price: "R$ 153.990",
        priceValue: 153990,
        maintenance: "R$ 3.900 / ano",
        maintenanceValue: 3900
      },
      {
        name: "GTS 250 TSI",
        year: 2026,
        engine: "1.4 250 TSI Flex",
        power: "150 cv",
        torque: "25,5 kgfm",
        torqueValue: 25.5,
        topSpeed: "206 km/h",
        topSpeedValue: 206,
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "8,4 s (0-100 km/h)",
        consumption: "11,2 km/l (G) cidade",
        consumptionValue: 11.2,
        price: "R$ 174.990",
        priceValue: 174990,
        maintenance: "R$ 4.300 / ano",
        maintenanceValue: 4300
      },
      {
        name: "Comfortline 200 TSI",
        year: 2025,
        engine: "1.0 200 TSI Flex",
        power: "128 cv",
        torque: "20,4 kgfm",
        torqueValue: 20.4,
        topSpeed: "190 km/h",
        topSpeedValue: 190,
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "10,0 s (0-100 km/h)",
        consumption: "12,1 km/l (G) cidade",
        consumptionValue: 12.1,
        price: "R$ 136.990",
        priceValue: 136990,
        maintenance: "R$ 3.700 / ano",
        maintenanceValue: 3700
      }
    ]
  },
  {
    id: 6,
    brand: "Honda",
    model: "Civic",
    shape: "sedan",
    category: "Sedan",
    color: "#1e293b",
    image2d: "assets/civic-touring.jpg",
    trunk: "495 litros",
    description: "Sedan médio com foco em sofisticação e dinâmica apurada, equipado com sistema híbrido que prioriza a tração elétrica na maior parte do tempo.",
    versions: [
      {
        name: "Touring e:HEV",
        year: 2026,
        engine: "2.0 Híbrido",
        power: "184 cv",
        torque: "32,1 kgfm",
        torqueValue: 32.1,
        topSpeed: "180 km/h",
        topSpeedValue: 180,
        wheelbase: "2.735 mm",
        wheelbaseValue: 2735,
        drivetrain: "Dianteira (FWD)",
        transmission: "e-CVT",
        acceleration: "7,8 s (0-100 km/h)",
        consumption: "18,3 km/l (G) cidade",
        consumptionValue: 18.3,
        price: "R$ 265.900",
        priceValue: 265900,
        maintenance: "R$ 4.200 / ano",
        maintenanceValue: 4200
      },
      {
        name: "Type R 2.0 Turbo",
        year: 2025,
        engine: "2.0 VTEC Turbo Gasolina",
        power: "297 cv",
        torque: "42,8 kgfm",
        torqueValue: 42.8,
        topSpeed: "275 km/h",
        topSpeedValue: 275,
        wheelbase: "2.735 mm",
        wheelbaseValue: 2735,
        drivetrain: "Dianteira (FWD + LSD)",
        transmission: "Manual 6 marchas",
        acceleration: "5,4 s (0-100 km/h)",
        consumption: "8,8 km/l (G) cidade",
        consumptionValue: 8.8,
        price: "R$ 429.900",
        priceValue: 429900,
        maintenance: "R$ 9.500 / ano",
        maintenanceValue: 9500
      }
    ]
  },
  {
    id: 7,
    brand: "Volvo",
    model: "EX30",
    shape: "suv-electric",
    category: "Elétrico",
    color: "#eab308",
    image2d: "assets/volvo-ex30.jpg",
    trunk: "318 litros",
    description: "SUV compacto premium 100% elétrico com design escandinavo minimalista, materiais reciclados e foco máximo em segurança ativa.",
    versions: [
      {
        name: "Ultra Extended Range",
        year: 2026,
        engine: "Elétrico Traseiro (69 kWh)",
        power: "272 cv",
        torque: "35,0 kgfm",
        torqueValue: 35.0,
        topSpeed: "180 km/h",
        topSpeedValue: 180,
        wheelbase: "2.650 mm",
        wheelbaseValue: 2650,
        drivetrain: "Traseira (RWD)",
        transmission: "Automático 1 marcha",
        acceleration: "5,3 s (0-100 km/h)",
        consumption: "338 km / 4,9 km/kWh",
        consumptionValue: 20.5,
        price: "R$ 293.950",
        priceValue: 293950,
        maintenance: "R$ 2.900 / ano",
        maintenanceValue: 2900
      },
      {
        name: "Core Single Engine",
        year: 2025,
        engine: "Elétrico Traseiro (51 kWh)",
        power: "272 cv",
        torque: "35,0 kgfm",
        torqueValue: 35.0,
        topSpeed: "180 km/h",
        topSpeedValue: 180,
        wheelbase: "2.650 mm",
        wheelbaseValue: 2650,
        drivetrain: "Traseira (RWD)",
        transmission: "Automático 1 marcha",
        acceleration: "5,7 s (0-100 km/h)",
        consumption: "250 km / 4,9 km/kWh",
        consumptionValue: 20.5,
        price: "R$ 229.950",
        priceValue: 229950,
        maintenance: "R$ 2.700 / ano",
        maintenanceValue: 2700
      }
    ]
  },
  {
    id: 8,
    brand: "Ford",
    model: "Mustang",
    shape: "muscle",
    category: "Esportivo",
    color: "#2563eb",
    image2d: "assets/mustang-gt.jpg",
    trunk: "382 litros",
    description: "O clássico muscle car norte-americano em sua geração mais moderna, mantendo o ronco inconfundível do motor V8 aspirado.",
    versions: [
      {
        name: "GT Performance V8",
        year: 2026,
        engine: "5.0 V8 Coyote",
        power: "488 cv",
        torque: "57,5 kgfm",
        torqueValue: 57.5,
        topSpeed: "250 km/h",
        topSpeedValue: 250,
        wheelbase: "2.719 mm",
        wheelbaseValue: 2719,
        drivetrain: "Traseira (RWD)",
        transmission: "Automático 10 marchas",
        acceleration: "4,3 s (0-100 km/h)",
        consumption: "6,2 km/l (G) cidade",
        consumptionValue: 6.2,
        price: "R$ 529.000",
        priceValue: 529000,
        maintenance: "R$ 14.200 / ano",
        maintenanceValue: 14200
      },
      {
        name: "Dark Horse V8",
        year: 2026,
        engine: "5.0 V8 Coyote Tuned",
        power: "507 cv",
        torque: "57,8 kgfm",
        torqueValue: 57.8,
        topSpeed: "267 km/h",
        topSpeedValue: 267,
        wheelbase: "2.719 mm",
        wheelbaseValue: 2719,
        drivetrain: "Traseira (RWD + Torsen)",
        transmission: "Manual Tremec 6m",
        acceleration: "4,1 s (0-100 km/h)",
        consumption: "5,9 km/l (G) cidade",
        consumptionValue: 5.9,
        price: "R$ 589.000",
        priceValue: 589000,
        maintenance: "R$ 16.000 / ano",
        maintenanceValue: 16000
      }
    ]
  },
  {
    id: 9,
    brand: "Volkswagen",
    model: "Polo",
    shape: "hatch",
    category: "Hatch",
    color: "#dc2626",
    image2d: "assets/vw-polo.jpg",
    trunk: "300 litros",
    description: "Um dos hatches mais vendidos do país, destacado pela plataforma modular MQB, ótima dirigibilidade e versões turbo eficientes.",
    versions: [
      {
        name: "Highline 170 TSI",
        year: 2026,
        engine: "1.0 170 TSI Flex",
        power: "116 cv",
        torque: "16,8 kgfm",
        torqueValue: 16.8,
        topSpeed: "195 km/h",
        topSpeedValue: 195,
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "10,5 s (0-100 km/h)",
        consumption: "13,5 km/l (G) cidade",
        consumptionValue: 13.5,
        price: "R$ 124.990",
        priceValue: 124990,
        maintenance: "R$ 3.100 / ano",
        maintenanceValue: 3100
      },
      {
        name: "GTS 250 TSI",
        year: 2025,
        engine: "1.4 250 TSI Flex",
        power: "150 cv",
        torque: "25,5 kgfm",
        torqueValue: 25.5,
        topSpeed: "206 km/h",
        topSpeedValue: 206,
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "8,3 s (0-100 km/h)",
        consumption: "11,6 km/l (G) cidade",
        consumptionValue: 11.6,
        price: "R$ 158.590",
        priceValue: 158590,
        maintenance: "R$ 4.100 / ano",
        maintenanceValue: 4100
      },
      {
        name: "Track 1.0 MPI",
        year: 2026,
        engine: "1.0 MPI Aspirado Flex",
        power: "84 cv",
        torque: "10,3 kgfm",
        torqueValue: 10.3,
        topSpeed: "173 km/h",
        topSpeedValue: 173,
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Manual 5 marchas",
        acceleration: "13,4 s (0-100 km/h)",
        consumption: "14,0 km/l (G) cidade",
        consumptionValue: 14.0,
        price: "R$ 92.990",
        priceValue: 92990,
        maintenance: "R$ 2.500 / ano",
        maintenanceValue: 2500
      }
    ]
  },
  {
    id: 10,
    brand: "Fiat",
    model: "Argo",
    shape: "hatch",
    category: "Hatch",
    color: "#cbd5e1",
    image2d: "assets/argo.jpg",
    trunk: "300 litros",
    description: "Hatchback compacto urbano com excelente custo de manutenção, suspensão acertada para o piso brasileiro e opção de câmbio automático CVT.",
    versions: [
      {
        name: "Trekking 1.3 CVT",
        year: 2026,
        engine: "1.3 Firefly Flex",
        power: "107 cv",
        torque: "13,7 kgfm",
        torqueValue: 13.7,
        topSpeed: "174 km/h",
        topSpeedValue: 174,
        wheelbase: "2.521 mm",
        wheelbaseValue: 2521,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático CVT 7m",
        acceleration: "11,2 s (0-100 km/h)",
        consumption: "12,8 km/l (G) cidade",
        consumptionValue: 12.8,
        price: "R$ 102.990",
        priceValue: 102990,
        maintenance: "R$ 2.600 / ano",
        maintenanceValue: 2600
      },
      {
        name: "Drive 1.0 Firefly",
        year: 2026,
        engine: "1.0 Firefly Flex",
        power: "75 cv",
        torque: "10,7 kgfm",
        torqueValue: 10.7,
        topSpeed: "162 km/h",
        topSpeedValue: 162,
        wheelbase: "2.521 mm",
        wheelbaseValue: 2521,
        drivetrain: "Dianteira (FWD)",
        transmission: "Manual 5 marchas",
        acceleration: "13,4 s (0-100 km/h)",
        consumption: "13,6 km/l (G) cidade",
        consumptionValue: 13.6,
        price: "R$ 86.990",
        priceValue: 86990,
        maintenance: "R$ 2.300 / ano",
        maintenanceValue: 2300
      }
    ]
  },
  {
    id: 11,
    brand: "Citroën",
    model: "C3 (Nova Geração)",
    shape: "suv-hatch",
    category: "Hatch",
    color: "#06b6d4",
    image2d: "assets/citroen-c3.jpg",
    trunk: "315 litros",
    description: "Hatch compacto com atitude de SUV, altura elevada do solo, posição de dirigir mais alta e nova opção com motor Turbo 200.",
    versions: [
      {
        name: "You! Turbo 200 CVT",
        year: 2026,
        engine: "1.0 Turbo 200 Flex",
        power: "130 cv",
        torque: "20,4 kgfm",
        torqueValue: 20.4,
        topSpeed: "194 km/h",
        topSpeedValue: 194,
        wheelbase: "2.540 mm",
        wheelbaseValue: 2540,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático CVT 7m",
        acceleration: "8,4 s (0-100 km/h)",
        consumption: "11,8 km/l (G) cidade",
        consumptionValue: 11.8,
        price: "R$ 100.990",
        priceValue: 100990,
        maintenance: "R$ 2.800 / ano",
        maintenanceValue: 2800
      },
      {
        name: "Live Pack 1.0",
        year: 2025,
        engine: "1.0 Firefly Flex",
        power: "75 cv",
        torque: "10,7 kgfm",
        torqueValue: 10.7,
        topSpeed: "160 km/h",
        topSpeedValue: 160,
        wheelbase: "2.540 mm",
        wheelbaseValue: 2540,
        drivetrain: "Dianteira (FWD)",
        transmission: "Manual 5 marchas",
        acceleration: "14,1 s (0-100 km/h)",
        consumption: "13,2 km/l (G) cidade",
        consumptionValue: 13.2,
        price: "R$ 83.990",
        priceValue: 83990,
        maintenance: "R$ 2.400 / ano",
        maintenanceValue: 2400
      }
    ]
  },
  {
    id: 12,
    brand: "Hyundai",
    model: "HB20",
    shape: "hatch",
    category: "Hatch",
    color: "#2563eb",
    image2d: "assets/hb20.jpg",
    trunk: "300 litros",
    description: "Um dos líderes de vendas no Brasil, destaca-se pelo pacote tecnológico, painel digital e motor 1.0 TGDI ágil e econômico.",
    versions: [
      {
        name: "Platinum Safety 1.0 TGDI",
        year: 2026,
        engine: "1.0 Turbo GDI Flex",
        power: "120 cv",
        torque: "17,5 kgfm",
        torqueValue: 17.5,
        topSpeed: "190 km/h",
        topSpeedValue: 190,
        wheelbase: "2.530 mm",
        wheelbaseValue: 2530,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "10,7 s (0-100 km/h)",
        consumption: "12,6 km/l (G) cidade",
        consumptionValue: 12.6,
        price: "R$ 122.290",
        priceValue: 122290,
        maintenance: "R$ 2.950 / ano",
        maintenanceValue: 2950
      },
      {
        name: "Comfort Plus 1.0",
        year: 2025,
        engine: "1.0 Kappa Flex",
        power: "80 cv",
        torque: "10,2 kgfm",
        torqueValue: 10.2,
        topSpeed: "161 km/h",
        topSpeedValue: 161,
        wheelbase: "2.530 mm",
        wheelbaseValue: 2530,
        drivetrain: "Dianteira (FWD)",
        transmission: "Manual 5 marchas",
        acceleration: "14,5 s (0-100 km/h)",
        consumption: "13,5 km/l (G) cidade",
        consumptionValue: 13.5,
        price: "R$ 90.690",
        priceValue: 90690,
        maintenance: "R$ 2.450 / ano",
        maintenanceValue: 2450
      }
    ]
  }
];

const paintPalette = [
  { hex: "#dc2626", name: "Vermelho" },
  { hex: "#2563eb", name: "Azul" },
  { hex: "#06b6d4", name: "Ciano" },
  { hex: "#eab308", name: "Amarelo" },
  { hex: "#cbd5e1", name: "Prata" },
  { hex: "#1e293b", name: "Preto" },
  { hex: "#f8fafc", name: "Branco" }
];

const carsGrid = document.getElementById("carsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

let activeCategory = "Todos";
let searchTerm = "";
let activeAnimationId = null;

// Armazena a versão selecionada para cada carro no catálogo
const selectedVersionByCar = {};
cars.forEach((car) => {
  selectedVersionByCar[car.id] = 0;
});

function build3DCar(car, hexColor) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hexColor),
    metalness: 0.72,
    roughness: 0.22
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.9,
    roughness: 0.1
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

  const shape = car.shape || "sedan";
  const specs = {
    "suv-mid": { L: 4.15, H: 0.66, W: 1.80, clear: 0.48, cabL: 2.35, cabH: 0.60, cabX: -0.25, wheelR: 0.39, wing: false, rack: true, cladding: true },
    "suv-coupe": { L: 3.95, H: 0.58, W: 1.75, clear: 0.44, cabL: 2.05, cabH: 0.52, cabX: -0.20, wheelR: 0.36, wing: false, rack: true, cladding: true },
    "suv-electric": { L: 3.90, H: 0.62, W: 1.78, clear: 0.45, cabL: 2.25, cabH: 0.56, cabX: -0.20, wheelR: 0.37, wing: false, rack: false, cladding: true },
    "suv-hatch": { L: 3.65, H: 0.58, W: 1.70, clear: 0.42, cabL: 2.05, cabH: 0.54, cabX: -0.25, wheelR: 0.34, wing: false, rack: true, cladding: true },
    "hatch": { L: 3.60, H: 0.50, W: 1.70, clear: 0.34, cabL: 2.05, cabH: 0.50, cabX: -0.28, wheelR: 0.32, wing: false, rack: false, cladding: false },
    "electric-hatch": { L: 3.70, H: 0.52, W: 1.74, clear: 0.35, cabL: 2.20, cabH: 0.52, cabX: -0.22, wheelR: 0.33, wing: false, rack: false, cladding: false },
    "sedan": { L: 4.25, H: 0.48, W: 1.76, clear: 0.33, cabL: 2.05, cabH: 0.48, cabX: -0.10, wheelR: 0.33, wing: false, rack: false, cladding: false },
    "porsche": { L: 4.10, H: 0.39, W: 1.88, clear: 0.27, cabL: 1.75, cabH: 0.39, cabX: -0.15, wheelR: 0.34, wing: true, rack: false, cladding: false },
    "muscle": { L: 4.35, H: 0.44, W: 1.88, clear: 0.29, cabL: 1.70, cabH: 0.41, cabX: -0.35, wheelR: 0.35, wing: true, rack: false, cladding: false }
  }[shape] || { L: 4.0, H: 0.5, W: 1.74, clear: 0.35, cabL: 2.0, cabH: 0.5, cabX: -0.15, wheelR: 0.33, wing: false, rack: false, cladding: false };

  // Chassi principal
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(specs.L, specs.H, specs.W), bodyMat);
  chassis.position.y = specs.clear + specs.H / 2;
  group.add(chassis);

  // Moldura inferior (para SUVs e aventureiros)
  if (specs.cladding) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(specs.L + 0.04, 0.12, specs.W + 0.04), trimMat);
    skirt.position.y = specs.clear + 0.06;
    group.add(skirt);
  }

  // Cabine
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(specs.cabL, specs.cabH, specs.W - 0.18), glassMat);
  cabin.position.set(specs.cabX, specs.clear + specs.H + specs.cabH / 2 - 0.04, 0);
  group.add(cabin);

  // Teto pintado na cor da carroceria
  const roof = new THREE.Mesh(new THREE.BoxGeometry(specs.cabL - 0.12, 0.05, specs.W - 0.2), bodyMat);
  roof.position.set(specs.cabX, specs.clear + specs.H + specs.cabH - 0.02, 0);
  group.add(roof);

  // Rack de teto para SUVs
  if (specs.rack) {
    [-specs.W / 2 + 0.22, specs.W / 2 - 0.22].forEach((zPos) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(specs.cabL - 0.3, 0.05, 0.05), rimMat);
      rail.position.set(specs.cabX, specs.clear + specs.H + specs.cabH + 0.03, zPos);
      group.add(rail);
    });
  }

  // Aerofólio para esportivos
  if (specs.wing) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, specs.W - 0.08), bodyMat);
    wing.position.set(-specs.L / 2 + 0.18, specs.clear + specs.H + 0.18, 0);
    group.add(wing);
  }

  // Grade frontal
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.05, specs.H * 0.45, specs.W * 0.52), trimMat);
  grille.position.set(specs.L / 2 + 0.01, specs.clear + specs.H * 0.42, 0);
  group.add(grille);

  // Faróis dianteiros e lanternas traseiras
  const lightGeo = new THREE.BoxGeometry(0.06, 0.13, 0.32);
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-specs.W / 2 + 0.26, specs.W / 2 - 0.26].forEach((zPos) => {
    const head = new THREE.Mesh(lightGeo, headMat);
    head.position.set(specs.L / 2 + 0.01, specs.clear + specs.H * 0.58, zPos);
    group.add(head);

    const tail = new THREE.Mesh(lightGeo, tailMat);
    tail.position.set(-specs.L / 2 - 0.01, specs.clear + specs.H * 0.58, zPos);
    group.add(tail);
  });

  // Rodas
  const wheelPositions = [
    [specs.L * 0.32, specs.wheelR, specs.W / 2 + 0.02],
    [specs.L * 0.32, specs.wheelR, -specs.W / 2 - 0.02],
    [-specs.L * 0.32, specs.wheelR, specs.W / 2 + 0.02],
    [-specs.L * 0.32, specs.wheelR, -specs.W / 2 - 0.02]
  ];

  wheelPositions.forEach(([x, y, z]) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(specs.wheelR, specs.wheelR, 0.24, 24), tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(x, y, z);
    group.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(specs.wheelR * 0.6, specs.wheelR * 0.6, 0.25, 16), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, y, z);
    group.add(rim);
  });

  // Interior detalhado (painel, volante, tela multimídia, console e bancos)
  const dashMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7 });
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, specs.W - 0.24), dashMat);
  dash.position.set(specs.cabX + 0.62, specs.clear + specs.H + 0.08, 0);
  group.add(dash);

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.18, 0.30),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  screen.position.set(specs.cabX + 0.40, specs.clear + specs.H + 0.17, 0);
  group.add(screen);

  const steeringWheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.025, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
  );
  steeringWheel.rotation.y = Math.PI / 2;
  steeringWheel.position.set(specs.cabX + 0.36, specs.clear + specs.H + 0.16, -0.36);
  group.add(steeringWheel);

  const seatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
  [-0.36, 0.36].forEach((zPos) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.42), seatMat);
    seat.position.set(specs.cabX - 0.22, specs.clear + specs.H + 0.12, zPos);
    group.add(seat);
  });

  return { group, bodyMat, cabin, roof, clearance: specs.clear, bodyH: specs.H, cabX: specs.cabX };
}

function renderCardThumbnail(car) {
  if (typeof THREE === "undefined") return "";
  const width = 400;
  const height = 220;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(4.3, 2.1, 4.3);
  camera.lookAt(0, 0.6, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const dir = new THREE.DirectionalLight(0xffffff, 1.4);
  dir.position.set(5, 8, 5);
  scene.add(dir);

  const { group } = build3DCar(car, car.color);
  scene.add(group);
  renderer.render(scene, camera);
  const dataUrl = renderer.domElement.toDataURL();
  renderer.dispose();
  return dataUrl;
}

const thumbnails = {};
cars.forEach((car) => {
  thumbnails[car.id] = renderCardThumbnail(car);
});

function renderCars() {
  const filtered = cars.filter((car) => {
    const matchesCategory = activeCategory === "Todos" || car.category === activeCategory;
    const versionsText = car.versions.map((v) => `${v.name} ${v.year} ${v.engine}`).join(" ");
    const text = `${car.brand} ${car.model} ${car.category} ${versionsText}`.toLowerCase();
    const matchesSearch = text.includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "modelo encontrado" : "modelos encontrados"}`;

  if (filtered.length === 0) {
    carsGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  carsGrid.innerHTML = filtered
    .map((car) => {
      const vIdx = selectedVersionByCar[car.id] || 0;
      const currentVer = car.versions[vIdx] || car.versions[0];
      const fallbackImg = thumbnails[car.id] || "";

      return `
      <article class="car-card" data-id="${car.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${car.brand} ${car.model}">
        <div class="car-image-wrap">
          <img src="${car.image2d || fallbackImg}" onerror="this.onerror=null;this.src='${fallbackImg}'" alt="${car.brand} ${car.model}" />
          <span class="category-badge badge-${car.category}">${car.category}</span>
        </div>
        <div class="car-body">
          <div class="car-header">
            <div>
              <div class="car-brand">${car.brand}</div>
              <h2 class="car-title">${car.model}</h2>
            </div>
            <span class="car-year">${currentVer.year}</span>
          </div>

          <div class="card-version-selector" style="margin: 8px 0;">
            <select class="card-version-select" data-car-id="${car.id}" aria-label="Selecionar ano e versão de ${car.brand} ${car.model}" style="width:100%;padding:6px 8px;border-radius:6px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-size:0.82rem;">
              ${car.versions
          .map(
            (v, idx) =>
              `<option value="${idx}" ${idx === vIdx ? "selected" : ""}>${v.year} â€¢ ${v.name}</option>`
          )
          .join("")}
            </select>
          </div>

          <div class="car-specs">
            <div class="spec-item">
              <span>Motor</span>
              <strong>${currentVer.engine}</strong>
            </div>
            <div class="spec-item">
              <span>Potência / Torque</span>
              <strong>${currentVer.power} â€¢ ${currentVer.torque}</strong>
            </div>
          </div>
          <div class="car-footer">
            <span class="car-price">${currentVer.price}</span>
            <button class="btn-details" type="button">Ver em 3D</button>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

function startInteractive3D(container, car) {
  if (typeof THREE === "undefined") return;
  const width = container.clientWidth || 680;
  const height = container.clientHeight || 300;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(4.5, 2.2, 4.5);
  camera.lookAt(0, 0.55, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
  keyLight.position.set(5, 8, 5);
  scene.add(keyLight);

  const { group, bodyMat, cabin, roof, clearance, bodyH, cabX } = build3DCar(car, car.color);
  scene.add(group);

  let isInterior = false;
  let isDragging = false;
  let prevX = 0;

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      isInterior = btn.dataset.view === "interior";
      cabin.visible = !isInterior;
      roof.visible = !isInterior;
      if (isInterior) {
        group.rotation.y = 0;
        camera.position.set(cabX - 0.15, clearance + bodyH + 0.28, -0.36);
        camera.lookAt(cabX + 1.2, clearance + bodyH + 0.12, 0);
      } else {
        camera.rotation.set(0, 0, 0);
        camera.position.set(4.5, 2.2, 4.5);
        camera.lookAt(0, 0.55, 0);
      }
    });
  });

  container.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
  });
  window.addEventListener("pointerup", () => {
    isDragging = false;
  });
  container.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    prevX = e.clientX;
    if (isInterior) {
      camera.rotation.y -= dx * 0.006;
    } else {
      group.rotation.y += dx * 0.01;
    }
  });

  document.querySelectorAll(".color-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      document.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      bodyMat.color.set(dot.dataset.color);
    });
  });

  function animate() {
    activeAnimationId = requestAnimationFrame(animate);
    if (!isDragging && !isInterior) group.rotation.y += 0.005;
    renderer.render(scene, camera);
  }
  animate();
}

function updateModalSpecs(car, versionIndex) {
  const ver = car.versions[versionIndex] || car.versions[0];
  document.getElementById("modalHeaderMeta").textContent = `${car.brand} • ${car.category} • ${ver.year}`;
  document.getElementById("modalTitle").textContent = `${car.model} ${ver.name}`;
  document.getElementById("modalPrice").textContent = ver.price;
  document.getElementById("modalSpecsGrid").innerHTML = `
    <div class="modal-spec-box"><span>Motor</span><strong>${ver.engine}</strong></div>
    <div class="modal-spec-box"><span>Potência</span><strong>${ver.power}</strong></div>
    <div class="modal-spec-box"><span>Torque</span><strong>${ver.torque}</strong></div>
    <div class="modal-spec-box"><span>Velocidade Final</span><strong>${ver.topSpeed}</strong></div>
    <div class="modal-spec-box"><span>0 a 100 km/h</span><strong>${ver.acceleration}</strong></div>
    <div class="modal-spec-box"><span>Consumo / Autonomia</span><strong>${ver.consumption}</strong></div>
    <div class="modal-spec-box"><span>Entre-eixos</span><strong>${ver.wheelbase}</strong></div>
    <div class="modal-spec-box"><span>Tração</span><strong>${ver.drivetrain}</strong></div>
    <div class="modal-spec-box"><span>Câmbio</span><strong>${ver.transmission}</strong></div>
    <div class="modal-spec-box"><span>Porta-malas</span><strong>${car.trunk}</strong></div>
    <div class="modal-spec-box"><span>Manutenção est.</span><strong>${ver.maintenance}</strong></div>
  `;
}

function openModal(carId) {
  const car = cars.find((c) => c.id === Number(carId));
  if (!car) return;

  if (activeAnimationId) cancelAnimationFrame(activeAnimationId);
  const vIdx = selectedVersionByCar[car.id] || 0;
  const ver = car.versions[vIdx] || car.versions[0];

  modalBody.innerHTML = `
    <div id="modal3DViewer" class="modal-viewer-wrap">
      <div class="view-toggle">
        <button class="view-btn active" data-view="exterior" type="button">3D Externo</button>
        <button class="view-btn" data-view="interior" type="button">3D Interno</button>
      </div>
      <span class="viewer-hint">Arraste para girar o modelo 3D</span>
    </div>
    <div class="modal-info">
      <div class="color-picker-bar">
        <span>Cor da pintura:</span>
        ${paintPalette
      .map(
        (p) =>
          `<button class="color-dot ${p.hex === car.color ? "active" : ""}" style="background:${p.hex}" data-color="${p.hex}" title="${p.name}" aria-label="Cor ${p.name}"></button>`
      )
      .join("")}
      </div>

      <div style="margin: 12px 0;">
        <label for="modalVersionSelect" style="display:block;font-size:0.85rem;margin-bottom:4px;color:#94a3b8;">Ano e Versão:</label>
        <select id="modalVersionSelect" style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f8fafc;font-size:0.95rem;">
          ${car.versions
      .map(
        (v, idx) =>
          `<option value="${idx}" ${idx === vIdx ? "selected" : ""}>${v.year} — ${v.name} (${v.price})</option>`
      )
      .join("")}
        </select>
      </div>

      <div class="modal-top">
        <div>
          <div id="modalHeaderMeta" class="car-brand">${car.brand} • ${car.category} • ${ver.year}</div>
          <h2 id="modalTitle" class="car-title" style="font-size: 1.5rem;">${car.model} ${ver.name}</h2>
        </div>
        <div id="modalPrice" class="car-price" style="font-size: 1.35rem;">${ver.price}</div>
      </div>
      <p class="modal-desc">${car.description}</p>
      <div id="modalSpecsGrid" class="modal-specs-grid"></div>
    </div>
  `;

  updateModalSpecs(car, vIdx);

  document.getElementById("modalVersionSelect").addEventListener("change", (e) => {
    const newIdx = Number(e.target.value);
    selectedVersionByCar[car.id] = newIdx;
    updateModalSpecs(car, newIdx);
    renderCars();
  });

  carModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  startInteractive3D(document.getElementById("modal3DViewer"), car);
}

function closeModal() {
  if (activeAnimationId) cancelAnimationFrame(activeAnimationId);
  carModal.classList.add("hidden");
  document.body.style.overflow = "";
}

// --- Eventos de Busca e Filtro ---
searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCars();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderCars();
  });
});

clearFiltersBtn.addEventListener("click", () => {
  activeCategory = "Todos";
  searchTerm = "";
  searchInput.value = "";
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.category === "Todos"));
  renderCars();
});

// --- Eventos dos Cards e Modal ---
carsGrid.addEventListener("change", (e) => {
  if (e.target.classList.contains("card-version-select")) {
    const carId = Number(e.target.dataset.carId);
    selectedVersionByCar[carId] = Number(e.target.value);
    renderCars();
  }
});

carsGrid.addEventListener("click", (e) => {
  if (e.target.closest(".card-version-select")) return;
  const card = e.target.closest(".car-card");
  if (card) openModal(card.dataset.id);
});

carsGrid.addEventListener("keydown", (e) => {
  if (e.target.closest(".card-version-select")) return;
  if (e.key === "Enter" || e.key === " ") {
    const card = e.target.closest(".car-card");
    if (card) {
      e.preventDefault();
      openModal(card.dataset.id);
    }
  }
});

closeModalBtn.addEventListener("click", closeModal);
carModal.addEventListener("click", (e) => {
  if (e.target === carModal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !carModal.classList.contains("hidden")) closeModal();
});

// --- Comparativo, Consultor IA e Problemas Crônicos ---
const tabButtons = document.querySelectorAll(".tab-btn");
const catalogSection = document.getElementById("catalogSection");
const catalogControls = document.getElementById("catalogControls");
const compareSection = document.getElementById("compareSection");
const aiSection = document.getElementById("aiSection");
const chronicSection = document.getElementById("chronicSection");
const chronicGrid = document.getElementById("chronicGrid");
const compareCarA = document.getElementById("compareCarA");
const compareCarB = document.getElementById("compareCarB");
const verdictBox = document.getElementById("verdictBox");
const compareTableWrap = document.getElementById("compareTableWrap");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    const tab = btn.dataset.tab;
    catalogSection.classList.toggle("hidden", tab !== "catalog");
    catalogControls.classList.toggle("hidden", tab !== "catalog");
    compareSection.classList.toggle("hidden", tab !== "compare");
    if (aiSection) aiSection.classList.toggle("hidden", tab !== "ai");
    if (chronicSection) chronicSection.classList.toggle("hidden", tab !== "chronic");
  });
});

function initCompare() {
  const options = cars
    .flatMap((c) =>
      c.versions.map(
        (v, vIdx) =>
          `<option value="${c.id}:${vIdx}">${c.brand} ${c.model} ${v.name} (${v.year})</option>`
      )
    )
    .join("");
  compareCarA.innerHTML = options;
  compareCarB.innerHTML = options;
  compareCarA.value = "1:0";
  compareCarB.value = "3:0";
  renderCompare();
}

function getCarAndVersion(compositeValue) {
  const [carIdStr, verIdxStr] = compositeValue.split(":");
  const car = cars.find((c) => c.id === Number(carIdStr));
  if (!car) return null;
  const ver = car.versions[Number(verIdxStr)] || car.versions[0];
  return { car, ver };
}

function renderCompare() {
  const itemA = getCarAndVersion(compareCarA.value);
  const itemB = getCarAndVersion(compareCarB.value);
  if (!itemA || !itemB) return;

  const { car: carA, ver: verA } = itemA;
  const { car: carB, ver: verB } = itemB;

  const priceWinnerA = verA.priceValue < verB.priceValue;
  const priceWinnerB = verB.priceValue < verA.priceValue;
  const maintWinnerA = verA.maintenanceValue < verB.maintenanceValue;
  const maintWinnerB = verB.maintenanceValue < verA.maintenanceValue;
  const consWinnerA = verA.consumptionValue > verB.consumptionValue;
  const consWinnerB = verB.consumptionValue > verA.consumptionValue;
  const speedWinnerA = verA.topSpeedValue > verB.topSpeedValue;
  const speedWinnerB = verB.topSpeedValue > verA.topSpeedValue;
  const torqueWinnerA = verA.torqueValue > verB.torqueValue;
  const torqueWinnerB = verB.torqueValue > verA.torqueValue;
  const wbWinnerA = verA.wheelbaseValue > verB.wheelbaseValue;
  const wbWinnerB = verB.wheelbaseValue > verA.wheelbaseValue;

  const totalA = verA.priceValue + verA.maintenanceValue * 3;
  const totalB = verB.priceValue + verB.maintenanceValue * 3;

  const nameA = `${carA.brand} ${carA.model} ${verA.name} (${verA.year})`;
  const nameB = `${carB.brand} ${carB.model} ${verB.name} (${verB.year})`;

  let verdictText = "";
  if (compareCarA.value === compareCarB.value) {
    verdictText = "Selecione dois modelos ou versões diferentes para ver o veredito de custo-benefício.";
  } else if (totalA < totalB) {
    const diff = (totalB - totalA).toLocaleString("pt-BR");
    verdictText = `<strong>${nameA}</strong> vale mais a pena no custo-benefício! Considerando compra + 3 anos de manutenção, você economiza cerca de <strong>R$ ${diff}</strong> em relação ao ${nameB}.`;
  } else {
    const diff = (totalA - totalB).toLocaleString("pt-BR");
    verdictText = `<strong>${nameB}</strong> vale mais a pena no custo-benefício! Considerando compra + 3 anos de manutenção, você economiza cerca de <strong>R$ ${diff}</strong> em relação ao ${nameA}.`;
  }

  verdictBox.innerHTML = `
    <h3>Veredito Custo-Benefício</h3>
    <p>${verdictText}</p>
  `;

  compareTableWrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Especificação</th>
          <th>${nameA}</th>
          <th>${nameB}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Preço estimado</td>
          <td class="${priceWinnerA ? "winner" : ""}">${verA.price}</td>
          <td class="${priceWinnerB ? "winner" : ""}">${verB.price}</td>
        </tr>
        <tr>
          <td>Manutenção anual est.</td>
          <td class="${maintWinnerA ? "winner" : ""}">${verA.maintenance}</td>
          <td class="${maintWinnerB ? "winner" : ""}">${verB.maintenance}</td>
        </tr>
        <tr>
          <td>Motor</td>
          <td>${verA.engine}</td>
          <td>${verB.engine}</td>
        </tr>
        <tr>
          <td>Potência</td>
          <td>${verA.power}</td>
          <td>${verB.power}</td>
        </tr>
        <tr>
          <td>Torque</td>
          <td class="${torqueWinnerA ? "winner" : ""}">${verA.torque}</td>
          <td class="${torqueWinnerB ? "winner" : ""}">${verB.torque}</td>
        </tr>
        <tr>
          <td>Velocidade Final</td>
          <td class="${speedWinnerA ? "winner" : ""}">${verA.topSpeed}</td>
          <td class="${speedWinnerB ? "winner" : ""}">${verB.topSpeed}</td>
        </tr>
        <tr>
          <td>Consumo / Autonomia</td>
          <td class="${consWinnerA ? "winner" : ""}">${verA.consumption}</td>
          <td class="${consWinnerB ? "winner" : ""}">${verB.consumption}</td>
        </tr>
        <tr>
          <td>Entre-eixos</td>
          <td class="${wbWinnerA ? "winner" : ""}">${verA.wheelbase}</td>
          <td class="${wbWinnerB ? "winner" : ""}">${verB.wheelbase}</td>
        </tr>
        <tr>
          <td>Tração</td>
          <td>${verA.drivetrain}</td>
          <td>${verB.drivetrain}</td>
        </tr>
      </tbody>
    </table>
  `;
}

compareCarA.addEventListener("change", renderCompare);
compareCarB.addEventListener("change", renderCompare);

// Inicialização
renderCars();
initCompare();

// --- Consultor IA Integrado ---
const aiRecommendBtn = document.getElementById("aiRecommendBtn");
const aiResults = document.getElementById("aiResults");
const aiPromptInput = document.getElementById("aiPromptInput");

function runAIAdvisor() {
  if (!aiResults) return;
  const promptText = (aiPromptInput ? aiPromptInput.value : "").toLowerCase();
  let budget = Number(document.getElementById("aiBudget").value);
  let enginePref = document.getElementById("aiEngine").value;
  let purpose = document.getElementById("aiPurpose").value;
  let catPref = document.getElementById("aiCategory").value;

  const numMatch = promptText.match(/(\d{2,3})[\s.]?(\d{3})?/);
  if (numMatch) {
    const val = Number(numMatch[0].replace(/\D/g, ""));
    if (val >= 50 && val <= 999) budget = val * 1000;
    else if (val >= 50000) budget = val;
  }
  if (promptText.includes("suv")) catPref = "SUV";
  else if (promptText.includes("sedan")) catPref = "Sedan";
  else if (promptText.includes("hatch")) catPref = "Hatch";
  else if (promptText.includes("elétrico") || promptText.includes("eletrico")) catPref = "Elétrico";
  else if (promptText.includes("esportivo")) catPref = "Esportivo";

  if (promptText.includes("híbrido") || promptText.includes("hibrido")) enginePref = "Híbrido";
  else if (promptText.includes("turbo")) enginePref = "Turbo";
  else if (promptText.includes("elétrico") || promptText.includes("eletrico")) enginePref = "Elétrico";

  if (promptText.includes("família") || promptText.includes("familia") || promptText.includes("viagem")) purpose = "familia";
  else if (promptText.includes("econom") || promptText.includes("barato")) purpose = "economia";
  else if (promptText.includes("esport") || promptText.includes("potên") || promptText.includes("poten")) purpose = "esporte";

  const scored = cars.map((car) => {
    const ver = car.versions[0];
    let score = 0;
    const reasons = [];

    if (ver.priceValue <= budget) {
      score += 40;
      reasons.push("dentro do seu orçamento");
    }
    if (catPref === "Qualquer" || car.category === catPref) {
      score += 30;
      if (catPref !== "Qualquer") reasons.push(`categoria ${car.category}`);
    }
    if (enginePref === "Qualquer" || ver.engine.toLowerCase().includes(enginePref.toLowerCase())) {
      score += 20;
      if (enginePref !== "Qualquer") reasons.push(`motorização ${enginePref}`);
    }
    if (purpose === "economia" && ver.maintenanceValue <= 3600) {
      score += 15;
      reasons.push("baixa manutenção anual");
    } else if (purpose === "familia" && (car.category === "SUV" || car.category === "Sedan")) {
      score += 15;
      reasons.push("bom espaço para família e viagens");
    } else if (purpose === "esporte" && (car.category === "Esportivo" || parseInt(ver.power, 10) >= 180)) {
      score += 15;
      reasons.push("alta potência e desempenho");
    } else if (purpose === "cidade" && (car.category === "Hatch" || car.category === "Elétrico")) {
      score += 15;
      reasons.push("ágil para o trânsito urbano");
    }

    return { car, ver, score, reasons };
  });

  scored.sort((a, b) => b.score - a.score);
  const top3 = scored.slice(0, 3);
  const best = top3[0];

  aiResults.innerHTML = `
    <div class="ai-summary">
      <strong>Recomendação principal:</strong> Para o orçamento de até <strong>R$ ${budget.toLocaleString("pt-BR")}</strong>, o modelo mais indicado é o <strong>${best.car.brand} ${best.car.model}</strong> (${best.ver.price}).
    </div>
    ${top3
      .map(
        ({ car, ver, score, reasons }) => `
        <div class="ai-rec-card">
          <img class="mini-thumb" src="${car.image2d || (typeof thumbnails !== "undefined" ? thumbnails[car.id] : "")}" alt="${car.brand} ${car.model}" />
          <span class="ai-match-badge">${Math.min(score, 100)}% compatível</span>
          <h3>${car.brand} ${car.model} (${car.category})</h3>
          <p style="color:var(--text-muted);font-size:0.88rem;">
            ${reasons.length > 0 ? "Destaque: " + reasons.join(", ") + "." : "Boa opção geral do catálogo."}
          </p>
          <div style="font-weight:700;color:#60a5fa;">${ver.price} • ${ver.engine} (${ver.power})</div>
          <button class="btn-details" type="button" onclick="openModal(${car.id})">Ver em 3D</button>
        </div>
      `
      )
      .join("")}
  `;
}

if (aiRecommendBtn) aiRecommendBtn.addEventListener("click", runAIAdvisor);
if (aiPromptInput) {
  aiPromptInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runAIAdvisor();
  });
}

// --- Problemas Crônicos e Soluções ---
const chronicData = {
  Compass: {
    issue: "Reservatório de expansão do líquido de arrefecimento em plástico pode ressecar e trincar, além de desgaste no trocador de calor do câmbio.",
    solution: "Substituir o reservatório plástico por um reservatório de metal (alumínio) e instalar kit de reforço / manutenção preventiva no trocador de calor."
  },
  Corolla: {
    issue: "Ruídos leves na suspensão dianteira em pisos irregulares e necessidade de limpeza periódica do filtro de ventilação da bateria híbrida.",
    solution: "Fazer a limpeza do filtro da bateria a cada 10.000 km e revisar buchas e bieletas da barra estabilizadora."
  },
  Dolphin: {
    issue: "Calibragem sensível dos pneus de perfil baixo e exposição da parte inferior da bateria em lombadas muito altas.",
    solution: "Instalar protetor de cárter/bateria em aço ou alumínio e manter a calibragem semanal recomendada."
  },
  "911": {
    issue: "Desgaste acelerado de pneus traseiros e freios em uso esportivo intenso, além de sensibilidade em lombadas na dianteira.",
    solution: "Usar sistema de elevação do eixo dianteiro (Front Axle Lift) e realizar alinhamento de pista após track days."
  },
  Nivus: {
    issue: "Pequenos rangidos internos no acabamento plástico do painel e atualização de software da central VW Play.",
    solution: "Aplicar fita de feltro antirruído nos pontos de contato do painel e manter a multimídia atualizada na concessionária."
  },
  Civic: {
    issue: "Altura livre do solo baixa para valetas e lombadas brasileiras, podendo raspar o para-choque dianteiro.",
    solution: "Passar em diagonal em valetas e aplicar protetor de borracha sob o spoiler dianteiro."
  },
  EX30: {
    issue: "Concentração de quase todos os comandos na tela central exige adaptação e atualizações OTA constantes.",
    solution: "Manter o software do sistema Google Automotive sempre atualizado e configurar atalhos rápidos no volante."
  },
  Mustang: {
    issue: "Alto consumo de combustível em trânsito urbano e aquecimento do diferencial em uso prolongado em pista.",
    solution: "Usar combustível de alta octanagem (Podium) e trocar o fluido do diferencial com frequência reduzida."
  },
  "208": {
    issue: "Nos motores 1.2 aspirados antigos, a correia dentada banhada a óleo exige atenção rigorosa; nos 1.0 Turbo, cuidar da qualidade do combustível.",
    solution: "Usar exclusivamente óleo na especificação exata da montadora e antecipar a troca da correia/velas conforme plano preventivo."
  },
  "2008": {
    issue: "Modelos 2020–2023 THP exigem cuidado com bomba de alta pressão e tampa de válvulas; novos 1.0 Turbo focam em manutenção preventiva do sistema de injeção.",
    solution: "Trocar óleo a cada 7.000–10.000 km, usar combustível aditivado de confiança e revisar o sistema de arrefecimento."
  }
};

function renderChronicSection() {
  if (!chronicGrid) return;
  chronicGrid.innerHTML = cars
    .map((car) => {
      const info = chronicData[car.model] || {
        issue: "Manutenção preventiva padrão de arrefecimento, suspensão e freios conforme quilometragem.",
        solution: "Seguir o plano de revisões periódicas com peças originais e fluidos especificados."
      };
      const thumb = car.image2d || (typeof thumbnails !== "undefined" ? thumbnails[car.id] : "");
      return `
        <article class="chronic-card">
          <div class="chronic-header">
            <img class="chronic-thumb" src="${thumb}" alt="${car.brand} ${car.model}" />
            <div>
              <div class="car-brand">${car.brand} • ${car.category}</div>
              <h3 class="car-title">${car.model}</h3>
            </div>
          </div>
          <div class="chronic-issue">
            <strong>Problema Crônico:</strong> ${info.issue}
          </div>
          <div class="chronic-solution">
            <strong>Como Resolver:</strong> ${info.solution}
          </div>
        </article>
      `;
    })
    .join("");
}

renderChronicSection();


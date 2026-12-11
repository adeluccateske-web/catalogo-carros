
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
  }, {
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
    image2d: "assets/nivus-highline.jpg",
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
        topSpeed: "202 km/h",
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "8,7 s (0-100 km/h)",
        consumption: "11,5 km/l (G) cidade",
        consumptionValue: 11.5,
        price: "R$ 174.990",
        priceValue: 174990,
        maintenance: "R$ 4.200 / ano",
        maintenanceValue: 4200
      }
    ]
  },
  {
    id: 6,
    brand: "Volkswagen",
    model: "Polo",
    shape: "hatch",
    category: "Hatch",
    color: "#2563eb",
    image2d: "assets/polo.jpg",
    trunk: "300 litros",
    description: "Hatch compacto com boa dirigibilidade, motores eficientes e ampla oferta de versões no mercado brasileiro.",
    versions: [
      {
        name: "Highline 170 TSI",
        year: 2026,
        engine: "1.0 170 TSI Flex",
        power: "116 cv",
        torque: "16,8 kgfm",
        torqueValue: 16.8,
        topSpeed: "192 km/h",
        topSpeedValue: 192,
        wheelbase: "2.566 mm",
        wheelbaseValue: 2566,
        drivetrain: "Dianteira (FWD)",
        transmission: "Automático 6 marchas",
        acceleration: "10,5 s (0-100 km/h)",
        consumption: "12,5 km/l (G) cidade",
        consumptionValue: 12.5,
        price: "R$ 123.990",
        priceValue: 123990,
        maintenance: "R$ 3.200 / ano",
        maintenanceValue: 3200
      }
    ]
  }, {
    id: 5,
    brand: "Volkswagen",
    model: "Nivus",
    shape: "suv-coupe",
    category: "SUV",
    color: "#475569",
    image2d: "assets/nivus-highline.jpg",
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
    id: 9,
    brand: "Peugeot",
    model: "208",
    category: "Hatch",
    year: 2026,
    years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
    color: "#64748b",
    engine: "1.0 Turbo 200 Flex",
    power: "130 cv",
    torque: "20,4 kgfm",
    transmission: "CVT 7 marchas",
    acceleration: "9,0 s (0-100 km/h)",
    consumption: "12,5 km/l (G) cidade",
    trunk: "265 litros",
    price: "R$ 114.990",
    priceValue: 114990,
    maintenance: "R$ 3.400 / ano",
    maintenanceValue: 3400,
    image2d: "assets/peugeot-208.jpg",
    versions: [
      { name: "Active 1.0 Firefly", engine: "1.0 Aspirado Flex", power: "75 cv", price: "R$ 89.990", priceValue: 89990 },
      { name: "Allure 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 104.990", priceValue: 104990 },
      { name: "GT 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 114.990", priceValue: 114990 }
    ],
    description: "Hatch compacto com design europeu marcante, i-Cockpit 3D e ótimo desempenho nas versões Turbo 200 (disponível de 2020 a 2026)."
  },
  {
    id: 10,
    brand: "Peugeot",
    model: "2008",
    category: "SUV",
    year: 2026,
    years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
    color: "#334155",
    engine: "1.0 Turbo 200 Flex",
    power: "130 cv",
    torque: "20,4 kgfm",
    transmission: "CVT 7 marchas",
    acceleration: "9,3 s (0-100 km/h)",
    consumption: "11,8 km/l (G) cidade",
    trunk: "419 litros",
    price: "R$ 139.990",
    priceValue: 139990,
    maintenance: "R$ 3.800 / ano",
    maintenanceValue: 3800,
    versions: [
      { name: "Active 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 124.990", priceValue: 124990 },
      { name: "Allure 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 132.990", priceValue: 132990 },
      { name: "GT 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 139.990", priceValue: 139990 }
    ],
    description: "SUV compacto da Peugeot renovado com motor Turbo 200, teto solar panorâmico e amplo porta-malas (modelos de 2020 a 2026)."
  },
  {
    id: 11,
    brand: "Fiat",
    model: "Argo Trekking",
    category: "Hatch",
    year: 2026,
    years: [2021, 2022, 2023, 2024, 2025, 2026],
    color: "#dc2626",
    engine: "1.3 Firefly Flex",
    power: "107 cv",
    torque: "13,7 kgfm",
    transmission: "CVT 7 marchas",
    acceleration: "10,8 s (0-100 km/h)",
    consumption: "12,8 km/l (G) cidade",
    trunk: "300 litros",
    price: "R$ 99.990",
    priceValue: 99990,
    maintenance: "R$ 2.900 / ano",
    maintenanceValue: 2900,
    image2d: "assets/argo.jpg",
    description: "Hatch aventureiro com suspensão elevada, ótimo custo de manutenção e robustez para o piso urbano brasileiro."
  },
  {
    id: 12,
    brand: "Hyundai",
    model: "HB20 Platinum",
    category: "Hatch",
    year: 2026,
    years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
    color: "#94a3b8",
    engine: "1.0 TGDI Turbo Flex",
    power: "120 cv",
    torque: "17,5 kgfm",
    transmission: "Automático 6 marchas",
    acceleration: "9,7 s (0-100 km/h)",
    consumption: "12,4 km/l (G) cidade",
    trunk: "300 litros",
    price: "R$ 111.990",
    priceValue: 111990,
    maintenance: "R$ 3.100 / ano",
    maintenanceValue: 3100,
    image2d: "assets/hb20.jpg",
    description: "Um dos hatches mais populares do Brasil, equipado com motor turbo econômico, pacote de segurança completo e 5 anos de garantia."
  }
];

const paintPalette = ["#dc2626", "#2563eb", "#06b6d4", "#eab308", "#cbd5e1", "#1e293b"];

const carsGrid = document.getElementById("carsGrid");
const searchInput = document.getElementById("searchInput");
const yearFilter = document.getElementById("yearFilter");
const filterButtons = document.querySelectorAll(".filter-btn");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

let activeCategory = "Todos";
let activeYear = "Todos";
let searchTerm = "";
let activeAnimationId = null;

function getCarSummary(car) {
  const v = car.versions && car.versions.length > 0 ? car.versions[0] : car;
  return {
    engine: v.engine || car.engine || "1.0 Turbo",
    power: v.power || car.power || "130 cv",
    price: v.price || car.price || "R$ 120.000",
    priceValue: v.priceValue || car.priceValue || 120000,
    maintenance: v.maintenance || car.maintenance || "R$ 3.500 / ano",
    maintenanceValue: v.maintenanceValue || car.maintenanceValue || 3500,
    consumption: v.consumption || car.consumption || "12,0 km/l",
    torque: v.torque || car.torque || "20,0 kgfm",
    transmission: v.transmission || car.transmission || "Automático",
    acceleration: v.acceleration || car.acceleration || "9,5 s",
    trunk: car.trunk || "350 litros"
  };
}

function build3DCar(category, hexColor) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hexColor || "#3b82f6"),
    metalness: 0.65,
    roughness: 0.25
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.9,
    roughness: 0.1
  });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

  const isSUV = category === "SUV";
  const isSport = category === "Esportivo";
  const isElectric = category === "Elétrico";
  const isHatch = category === "Hatch";

  const bodyH = isSUV ? 0.65 : isSport ? 0.42 : 0.5;
  const bodyL = isElectric || isHatch ? 3.5 : 4.0;
  const bodyW = isSport ? 1.85 : 1.72;
  const clearance = isSUV ? 0.48 : isSport ? 0.3 : 0.36;

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(bodyL, bodyH, bodyW), bodyMat);
  chassis.position.y = clearance + bodyH / 2;
  group.add(chassis);

  const cabinL = isSport ? 1.7 : isSUV ? 2.2 : 2.0;
  const cabinH = isSUV ? 0.58 : isSport ? 0.4 : 0.5;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(cabinL, cabinH, bodyW - 0.18), glassMat);
  cabin.position.set(isSport ? -0.2 : -0.1, clearance + bodyH + cabinH / 2 - 0.04, 0);
  group.add(cabin);

  if (isSport) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, bodyW - 0.1), bodyMat);
    wing.position.set(-bodyL / 2 + 0.18, clearance + bodyH + 0.18, 0);
    group.add(wing);
  }

  const lightGeo = new THREE.BoxGeometry(0.06, 0.14, 0.34);
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-bodyW / 2 + 0.28, bodyW / 2 - 0.28].forEach((zPos) => {
    const head = new THREE.Mesh(lightGeo, headMat);
    head.position.set(bodyL / 2 + 0.01, clearance + bodyH * 0.55, zPos);
    group.add(head);

    const tail = new THREE.Mesh(lightGeo, tailMat);
    tail.position.set(-bodyL / 2 - 0.01, clearance + bodyH * 0.55, zPos);
    group.add(tail);
  });

  const wheelR = isSUV ? 0.38 : 0.33;
  const wheelPositions = [
    [bodyL * 0.32, wheelR, bodyW / 2 + 0.02],
    [bodyL * 0.32, wheelR, -bodyW / 2 - 0.02],
    [-bodyL * 0.32, wheelR, bodyW / 2 + 0.02],
    [-bodyL * 0.32, wheelR, -bodyW / 2 - 0.02]
  ];

  wheelPositions.forEach(([x, y, z]) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(wheelR, wheelR, 0.24, 24), tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(x, y, z);
    group.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.58, wheelR * 0.58, 0.25, 16), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, y, z);
    group.add(rim);
  });

  const dashMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7 });
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, bodyW - 0.24), dashMat);
  dash.position.set(0.55, clearance + bodyH + 0.08, 0);
  group.add(dash);

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.18, 0.28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  screen.position.set(0.32, clearance + bodyH + 0.16, 0);
  group.add(screen);

  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.025, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
  );
  wheel.rotation.y = Math.PI / 2;
  wheel.position.set(0.28, clearance + bodyH + 0.16, -0.36);
  group.add(wheel);

  const seatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
  [-0.36, 0.36].forEach((zPos) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.42), seatMat);
    seat.position.set(-0.35, clearance + bodyH + 0.12, zPos);
    group.add(seat);
  });

  return { group, bodyMat, cabin, clearance, bodyH };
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

  const { group } = build3DCar(car.category, car.color);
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
    const carYears = car.years || [car.year];
    const matchesYear = activeYear === "Todos" || carYears.includes(Number(activeYear));
    const summary = getCarSummary(car);
    const text = `${car.brand} ${car.model} ${summary.engine} ${car.category}`.toLowerCase();
    const matchesSearch = text.includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesYear && matchesSearch;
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
      const s = getCarSummary(car);
      const displayYear = activeYear !== "Todos" ? activeYear : car.year;
      return `
      <article class="car-card" data-id="${car.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${car.brand} ${car.model}">
        <div class="car-image-wrap">
          <img src="${car.image2d || thumbnails[car.id]}" alt="${car.brand} ${car.model}" />
          <span class="category-badge badge-${car.category}">${car.category}</span>
        </div>
        <div class="car-body">
          <div class="car-header">
            <div>
              <div class="car-brand">${car.brand}</div>
              <h2 class="car-title">${car.model}</h2>
            </div>
            <span class="car-year">${displayYear}</span>
          </div>
          <div class="car-specs">
            <div class="spec-item">
              <span>Motor</span>
              <strong>${s.engine}</strong>
            </div>
            <div class="spec-item">
              <span>Potência</span>
              <strong>${s.power}</strong>
            </div>
          </div>
          <div class="car-footer">
            <span class="car-price">${s.price}</span>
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

  const { group, bodyMat, cabin, clearance, bodyH } = build3DCar(car.category, car.color);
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
      if (isInterior) {
        group.rotation.y = 0;
        camera.position.set(-0.25, clearance + bodyH + 0.28, -0.36);
        camera.lookAt(1.2, clearance + bodyH + 0.12, 0);
      } else {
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

function openModal(carId) {
  const car = cars.find((c) => c.id === Number(carId));
  if (!car) return;

  if (activeAnimationId) cancelAnimationFrame(activeAnimationId);

  const carYears = car.years || [car.year];
  const versions = car.versions && car.versions.length > 0 ? car.versions : [getCarSummary(car)];
  const initial = versions[0];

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
            (hex) =>
              `<button class="color-dot ${hex === car.color ? "active" : ""}" style="background:${hex}" data-color="${hex}" aria-label="Cor ${hex}"></button>`
          )
          .join("")}
      </div>
      <div class="modal-selectors">
        <div class="select-group">
          <label for="modalYearSelect">Ano</label>
          <select id="modalYearSelect">
            ${carYears
              .slice()
              .reverse()
              .map((y) => `<option value="${y}">${y}</option>`)
              .join("")}
          </select>
        </div>
        <div class="select-group">
          <label for="modalVersionSelect">Versão</label>
          <select id="modalVersionSelect">
            ${versions.map((v, idx) => `<option value="${idx}">${v.name || "Única"}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="modal-top">
        <div>
          <div class="car-brand">${car.brand} • ${car.category}</div>
          <h2 id="modalTitle" class="car-title" style="font-size: 1.5rem;">${car.model}</h2>
        </div>
        <div id="modalPrice" class="car-price" style="font-size: 1.35rem;">${initial.price || car.price}</div>
      </div>
      <p class="modal-desc">${car.description || ""}</p>
      <div class="modal-specs-grid">
        <div class="modal-spec-box"><span>Motor</span><strong id="specEngine">${initial.engine || car.engine}</strong></div>
        <div class="modal-spec-box"><span>Potência</span><strong id="specPower">${initial.power || car.power}</strong></div>
        <div class="modal-spec-box"><span>Torque</span><strong>${initial.torque || car.torque || "20,0 kgfm"}</strong></div>
        <div class="modal-spec-box"><span>Câmbio</span><strong>${initial.transmission || car.transmission || "Automático"}</strong></div>
        <div class="modal-spec-box"><span>0 a 100 km/h</span><strong>${initial.acceleration || car.acceleration || "9,5 s"}</strong></div>
        <div class="modal-spec-box"><span>Consumo / Autonomia</span><strong>${initial.consumption || car.consumption || "12,0 km/l"}</strong></div>
        <div class="modal-spec-box"><span>Porta-malas</span><strong>${car.trunk || "350 litros"}</strong></div>
      </div>
    </div>
  `;

  const versionSelect = document.getElementById("modalVersionSelect");
  versionSelect.addEventListener("change", () => {
    const v = versions[Number(versionSelect.value)] || initial;
    document.getElementById("modalPrice").textContent = v.price || car.price;
    document.getElementById("specEngine").textContent = v.engine || car.engine;
    document.getElementById("specPower").textContent = v.power || car.power;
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

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCars();
});

yearFilter.addEventListener("change", (e) => {
  activeYear = e.target.value;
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
  activeYear = "Todos";
  searchTerm = "";
  searchInput.value = "";
  yearFilter.value = "Todos";
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.category === "Todos"));
  renderCars();
});

carsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".car-card");
  if (card) openModal(card.dataset.id);
});

carsGrid.addEventListener("keydown", (e) => {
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

renderCars();

// --- Abas, Comparativo e Consultor IA ---
const tabButtons = document.querySelectorAll(".tab-btn");
const catalogSection = document.getElementById("catalogSection");
const catalogControls = document.getElementById("catalogControls");
const compareSection = document.getElementById("compareSection");
const aiSection = document.getElementById("aiSection");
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
    aiSection.classList.toggle("hidden", tab !== "ai");
  });
});

function initCompare() {
  const options = cars
    .map((c) => `<option value="${c.id}">${c.brand} ${c.model} (${c.category})</option>`)
    .join("");
  compareCarA.innerHTML = options;
  compareCarB.innerHTML = options;
  compareCarA.value = String(cars[0].id);
  compareCarB.value = String(cars[cars.length - 1].id);
  renderCompare();
}

function renderCompare() {
  const carA = cars.find((c) => c.id === Number(compareCarA.value));
  const carB = cars.find((c) => c.id === Number(compareCarB.value));
  if (!carA || !carB) return;

  const sA = getCarSummary(carA);
  const sB = getCarSummary(carB);

  const priceWinnerA = sA.priceValue < sB.priceValue;
  const priceWinnerB = sB.priceValue < sA.priceValue;
  const maintWinnerA = sA.maintenanceValue < sB.maintenanceValue;
  const maintWinnerB = sB.maintenanceValue < sA.maintenanceValue;

  const totalA = sA.priceValue + sA.maintenanceValue * 3;
  const totalB = sB.priceValue + sB.maintenanceValue * 3;

  let verdictText = "";
  if (carA.id === carB.id) {
    verdictText = "Selecione dois modelos diferentes para ver o veredito de custo-benefício.";
  } else if (totalA < totalB) {
    const diff = (totalB - totalA).toLocaleString("pt-BR");
    verdictText = `<strong>${carA.brand} ${carA.model}</strong> vale mais a pena no custo-benefício! Considerando compra + 3 anos de manutenção, você economiza cerca de <strong>R$ ${diff}</strong> em relação ao ${carB.brand} ${carB.model}.`;
  } else {
    const diff = (totalA - totalB).toLocaleString("pt-BR");
    verdictText = `<strong>${carB.brand} ${carB.model}</strong> vale mais a pena no custo-benefício! Considerando compra + 3 anos de manutenção, você economiza cerca de <strong>R$ ${diff}</strong> em relação ao ${carA.brand} ${carA.model}.`;
  }

  verdictBox.innerHTML = `<h3>Veredito Custo-Benefício</h3><p>${verdictText}</p>`;

  compareTableWrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Especificação</th>
          <th>${carA.brand} ${carA.model}</th>
          <th>${carB.brand} ${carB.model}</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Preço estimado</td><td class="${priceWinnerA ? "winner" : ""}">${sA.price}</td><td class="${priceWinnerB ? "winner" : ""}">${sB.price}</td></tr>
        <tr><td>Manutenção anual est.</td><td class="${maintWinnerA ? "winner" : ""}">${sA.maintenance}</td><td class="${maintWinnerB ? "winner" : ""}">${sB.maintenance}</td></tr>
        <tr><td>Motor</td><td>${sA.engine}</td><td>${sB.engine}</td></tr>
        <tr><td>Potência</td><td>${sA.power}</td><td>${sB.power}</td></tr>
        <tr><td>Consumo / Autonomia</td><td>${sA.consumption}</td><td>${sB.consumption}</td></tr>
      </tbody>
    </table>
  `;
}

compareCarA.addEventListener("change", renderCompare);
compareCarB.addEventListener("change", renderCompare);
initCompare();

// --- Consultor IA ---
const aiRecommendBtn = document.getElementById("aiRecommendBtn");
const aiResults = document.getElementById("aiResults");

aiRecommendBtn.addEventListener("click", () => {
  const budget = Number(document.getElementById("aiBudget").value);
  const enginePref = document.getElementById("aiEngine").value;
  const purpose = document.getElementById("aiPurpose").value;
  const catPref = document.getElementById("aiCategory").value;

  const scored = cars.map((car) => {
    const s = getCarSummary(car);
    let score = 0;
    const reasons = [];

    if (s.priceValue <= budget) {
      score += 40;
      reasons.push("dentro do seu orçamento");
    }
    if (catPref === "Qualquer" || car.category === catPref) {
      score += 30;
      if (catPref !== "Qualquer") reasons.push(`categoria ${car.category}`);
    }
    if (enginePref === "Qualquer" || s.engine.toLowerCase().includes(enginePref.toLowerCase())) {
      score += 20;
      if (enginePref !== "Qualquer") reasons.push(`motorização ${enginePref}`);
    }
    if (purpose === "economia" && s.maintenanceValue <= 3600) {
      score += 15;
      reasons.push("baixa manutenção anual");
    } else if (purpose === "familia" && (car.category === "SUV" || car.category === "Sedan")) {
      score += 15;
      reasons.push("bom espaço para família e viagens");
    } else if (purpose === "esporte" && (car.category === "Esportivo" || parseInt(s.power, 10) >= 180)) {
      score += 15;
      reasons.push("alta potência e desempenho");
    } else if (purpose === "cidade" && (car.category === "Hatch" || car.category === "Elétrico")) {
      score += 15;
      reasons.push("ágil para o trânsito urbano");
    }

    return { car, summary: s, score, reasons };
  });

  scored.sort((a, b) => b.score - a.score);
  const top3 = scored.slice(0, 3);

  aiResults.innerHTML = top3
    .map(
      ({ car, summary, score, reasons }) => `
      <div class="ai-rec-card">
        <span class="ai-match-badge">${Math.min(score, 100)}% compatível</span>
        <h3>${car.brand} ${car.model} (${car.category})</h3>
        <p style="color:var(--text-muted);font-size:0.88rem;">
          ${reasons.length > 0 ? "Destaque: " + reasons.join(", ") + "." : "Boa opção geral do catálogo."}
        </p>
        <div style="font-weight:700;color:#60a5fa;">${summary.price} • ${summary.engine} (${summary.power})</div>
        <button class="btn-details" type="button" onclick="openModal(${car.id})">Ver em 3D</button>
      </div>
    `
    )
    .join("");
});

  {
    id: 9,
    brand: "Peugeot",
    model: "208",
    category: "Hatch",
    year: 2026,
    years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
    color: "#64748b",
    engine: "1.0 Turbo 200 Flex",
    power: "130 cv",
    torque: "20,4 kgfm",
    transmission: "CVT 7 marchas",
    acceleration: "9,0 s (0-100 km/h)",
    consumption: "12,5 km/l (G) cidade",
    trunk: "265 litros",
    price: "R$ 114.990",
    priceValue: 114990,
    maintenance: "R$ 3.400 / ano",
    maintenanceValue: 3400,
    image2d: "assets/peugeot-208.jpg",
    versions: [
      { name: "Active 1.0 Firefly", engine: "1.0 Aspirado Flex", power: "75 cv", price: "R$ 89.990", priceValue: 89990 },
      { name: "Allure 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 104.990", priceValue: 104990 },
      { name: "GT 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 114.990", priceValue: 114990 }
    ],
    description: "Hatch compacto com design europeu marcante, i-Cockpit 3D e ótimo desempenho nas versões Turbo 200 (disponível de 2020 a 2026)."
  },
  {
    id: 10,
    brand: "Peugeot",
    model: "2008",
    category: "SUV",
    year: 2026,
    years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
    color: "#334155",
    engine: "1.0 Turbo 200 Flex",
    power: "130 cv",
    torque: "20,4 kgfm",
    transmission: "CVT 7 marchas",
    acceleration: "9,3 s (0-100 km/h)",
    consumption: "11,8 km/l (G) cidade",
    trunk: "419 litros",
    price: "R$ 139.990",
    priceValue: 139990,
    maintenance: "R$ 3.800 / ano",
    maintenanceValue: 3800,
    versions: [
      { name: "Active 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 124.990", priceValue: 124990 },
      { name: "Allure 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 132.990", priceValue: 132990 },
      { name: "GT 1.0 Turbo", engine: "1.0 Turbo 200 Flex", power: "130 cv", price: "R$ 139.990", priceValue: 139990 }
    ],
    description: "SUV compacto da Peugeot renovado com motor Turbo 200, teto solar panorâmico e amplo porta-malas (modelos de 2020 a 2026)."
  },
  {
    id: 11,
    brand: "Fiat",
    model: "Argo Trekking",
    category: "Hatch",
    year: 2026,
    years: [2021, 2022, 2023, 2024, 2025, 2026],
    color: "#dc2626",
    engine: "1.3 Firefly Flex",
    power: "107 cv",
    torque: "13,7 kgfm",
    transmission: "CVT 7 marchas",
    acceleration: "10,8 s (0-100 km/h)",
    consumption: "12,8 km/l (G) cidade",
    trunk: "300 litros",
    price: "R$ 99.990",
    priceValue: 99990,
    maintenance: "R$ 2.900 / ano",
    maintenanceValue: 2900,
    image2d: "assets/argo.jpg",
    description: "Hatch aventureiro com suspensão elevada, ótimo custo de manutenção e robustez para o piso urbano brasileiro."
  },
  {
    id: 12,
    brand: "Hyundai",
    model: "HB20 Platinum",
    category: "Hatch",
    year: 2026,
    years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
    color: "#94a3b8",
    engine: "1.0 TGDI Turbo Flex",
    power: "120 cv",
    torque: "17,5 kgfm",
    transmission: "Automático 6 marchas",
    acceleration: "9,7 s (0-100 km/h)",
    consumption: "12,4 km/l (G) cidade",
    trunk: "300 litros",
    price: "R$ 111.990",
    priceValue: 111990,
    maintenance: "R$ 3.100 / ano",
    maintenanceValue: 3100,
    image2d: "assets/hb20.jpg",
    description: "Um dos hatches mais populares do Brasil, equipado com motor turbo econômico, pacote de segurança completo e 5 anos de garantia."
  }
];

const paintPalette = ["#dc2626", "#2563eb", "#06b6d4", "#eab308", "#cbd5e1", "#1e293b"];

const carsGrid = document.getElementById("carsGrid");
const searchInput = document.getElementById("searchInput");
const yearFilter = document.getElementById("yearFilter");
const filterButtons = document.querySelectorAll(".filter-btn");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const carModal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

let activeCategory = "Todos";
let activeYear = "Todos";
let searchTerm = "";
let activeAnimationId = null;

function getCarSummary(car) {
  const v = car.versions && car.versions.length > 0 ? car.versions[0] : car;
  return {
    engine: v.engine || car.engine || "1.0 Turbo",
    power: v.power || car.power || "130 cv",
    price: v.price || car.price || "R$ 120.000",
    priceValue: v.priceValue || car.priceValue || 120000,
    maintenance: v.maintenance || car.maintenance || "R$ 3.500 / ano",
    maintenanceValue: v.maintenanceValue || car.maintenanceValue || 3500,
    consumption: v.consumption || car.consumption || "12,0 km/l",
    torque: v.torque || car.torque || "20,0 kgfm",
    transmission: v.transmission || car.transmission || "Automático",
    acceleration: v.acceleration || car.acceleration || "9,5 s",
    trunk: car.trunk || "350 litros"
  };
}

function build3DCar(category, hexColor) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hexColor || "#3b82f6"),
    metalness: 0.65,
    roughness: 0.25
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.9,
    roughness: 0.1
  });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

  const isSUV = category === "SUV";
  const isSport = category === "Esportivo";
  const isElectric = category === "Elétrico";
  const isHatch = category === "Hatch";

  const bodyH = isSUV ? 0.65 : isSport ? 0.42 : 0.5;
  const bodyL = isElectric || isHatch ? 3.5 : 4.0;
  const bodyW = isSport ? 1.85 : 1.72;
  const clearance = isSUV ? 0.48 : isSport ? 0.3 : 0.36;

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(bodyL, bodyH, bodyW), bodyMat);
  chassis.position.y = clearance + bodyH / 2;
  group.add(chassis);

  const cabinL = isSport ? 1.7 : isSUV ? 2.2 : 2.0;
  const cabinH = isSUV ? 0.58 : isSport ? 0.4 : 0.5;
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(cabinL, cabinH, bodyW - 0.18), glassMat);
  cabin.position.set(isSport ? -0.2 : -0.1, clearance + bodyH + cabinH / 2 - 0.04, 0);
  group.add(cabin);

  if (isSport) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, bodyW - 0.1), bodyMat);
    wing.position.set(-bodyL / 2 + 0.18, clearance + bodyH + 0.18, 0);
    group.add(wing);
  }

  const lightGeo = new THREE.BoxGeometry(0.06, 0.14, 0.34);
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  [-bodyW / 2 + 0.28, bodyW / 2 - 0.28].forEach((zPos) => {
    const head = new THREE.Mesh(lightGeo, headMat);
    head.position.set(bodyL / 2 + 0.01, clearance + bodyH * 0.55, zPos);
    group.add(head);

    const tail = new THREE.Mesh(lightGeo, tailMat);
    tail.position.set(-bodyL / 2 - 0.01, clearance + bodyH * 0.55, zPos);
    group.add(tail);
  });

  const wheelR = isSUV ? 0.38 : 0.33;
  const wheelPositions = [
    [bodyL * 0.32, wheelR, bodyW / 2 + 0.02],
    [bodyL * 0.32, wheelR, -bodyW / 2 - 0.02],
    [-bodyL * 0.32, wheelR, bodyW / 2 + 0.02],
    [-bodyL * 0.32, wheelR, -bodyW / 2 - 0.02]
  ];

  wheelPositions.forEach(([x, y, z]) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(wheelR, wheelR, 0.24, 24), tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(x, y, z);
    group.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(wheelR * 0.58, wheelR * 0.58, 0.25, 16), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, y, z);
    group.add(rim);
  });

  const dashMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.7 });
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, bodyW - 0.24), dashMat);
  dash.position.set(0.55, clearance + bodyH + 0.08, 0);
  group.add(dash);

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.18, 0.28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  screen.position.set(0.32, clearance + bodyH + 0.16, 0);
  group.add(screen);

  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.025, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
  );
  wheel.rotation.y = Math.PI / 2;
  wheel.position.set(0.28, clearance + bodyH + 0.16, -0.36);
  group.add(wheel);

  const seatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.8 });
  [-0.36, 0.36].forEach((zPos) => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.45, 0.42), seatMat);
    seat.position.set(-0.35, clearance + bodyH + 0.12, zPos);
    group.add(seat);
  });

  return { group, bodyMat, cabin, clearance, bodyH };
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

  const { group } = build3DCar(car.category, car.color);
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
    const carYears = car.years || [car.year];
    const matchesYear = activeYear === "Todos" || carYears.includes(Number(activeYear));
    const summary = getCarSummary(car);
    const text = `${car.brand} ${car.model} ${summary.engine} ${car.category}`.toLowerCase();
    const matchesSearch = text.includes(searchTerm.trim().toLowerCase());
    return matchesCategory && matchesYear && matchesSearch;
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
      const s = getCarSummary(car);
      const displayYear = activeYear !== "Todos" ? activeYear : car.year;
      return `
      <article class="car-card" data-id="${car.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${car.brand} ${car.model}">
        <div class="car-image-wrap">
          <img src="${car.image2d || thumbnails[car.id]}" alt="${car.brand} ${car.model}" />
          <span class="category-badge badge-${car.category}">${car.category}</span>
        </div>
        <div class="car-body">
          <div class="car-header">
            <div>
              <div class="car-brand">${car.brand}</div>
              <h2 class="car-title">${car.model}</h2>
            </div>
            <span class="car-year">${displayYear}</span>
          </div>
          <div class="car-specs">
            <div class="spec-item">
              <span>Motor</span>
              <strong>${s.engine}</strong>
            </div>
            <div class="spec-item">
              <span>Potência</span>
              <strong>${s.power}</strong>
            </div>
          </div>
          <div class="car-footer">
            <span class="car-price">${s.price}</span>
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

  const { group, bodyMat, cabin, clearance, bodyH } = build3DCar(car.category, car.color);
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
      if (isInterior) {
        group.rotation.y = 0;
        camera.position.set(-0.25, clearance + bodyH + 0.28, -0.36);
        camera.lookAt(1.2, clearance + bodyH + 0.12, 0);
      } else {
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

function openModal(carId) {
  const car = cars.find((c) => c.id === Number(carId));
  if (!car) return;

  if (activeAnimationId) cancelAnimationFrame(activeAnimationId);

  const carYears = car.years || [car.year];
  const versions = car.versions && car.versions.length > 0 ? car.versions : [getCarSummary(car)];
  const initial = versions[0];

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
            (hex) =>
              `<button class="color-dot ${hex === car.color ? "active" : ""}" style="background:${hex}" data-color="${hex}" aria-label="Cor ${hex}"></button>`
          )
          .join("")}
      </div>
      <div class="modal-selectors">
        <div class="select-group">
          <label for="modalYearSelect">Ano</label>
          <select id="modalYearSelect">
            ${carYears
              .slice()
              .reverse()
              .map((y) => `<option value="${y}">${y}</option>`)
              .join("")}
          </select>
        </div>
        <div class="select-group">
          <label for="modalVersionSelect">Versão</label>
          <select id="modalVersionSelect">
            ${versions.map((v, idx) => `<option value="${idx}">${v.name || "Única"}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="modal-top">
        <div>
          <div class="car-brand">${car.brand} • ${car.category}</div>
          <h2 id="modalTitle" class="car-title" style="font-size: 1.5rem;">${car.model}</h2>
        </div>
        <div id="modalPrice" class="car-price" style="font-size: 1.35rem;">${initial.price || car.price}</div>
      </div>
      <p class="modal-desc">${car.description || ""}</p>
      <div class="modal-specs-grid">
        <div class="modal-spec-box"><span>Motor</span><strong id="specEngine">${initial.engine || car.engine}</strong></div>
        <div class="modal-spec-box"><span>Potência</span><strong id="specPower">${initial.power || car.power}</strong></div>
        <div class="modal-spec-box"><span>Torque</span><strong>${initial.torque || car.torque || "20,0 kgfm"}</strong></div>
        <div class="modal-spec-box"><span>Câmbio</span><strong>${initial.transmission || car.transmission || "Automático"}</strong></div>
        <div class="modal-spec-box"><span>0 a 100 km/h</span><strong>${initial.acceleration || car.acceleration || "9,5 s"}</strong></div>
        <div class="modal-spec-box"><span>Consumo / Autonomia</span><strong>${initial.consumption || car.consumption || "12,0 km/l"}</strong></div>
        <div class="modal-spec-box"><span>Porta-malas</span><strong>${car.trunk || "350 litros"}</strong></div>
      </div>
    </div>
  `;

  const versionSelect = document.getElementById("modalVersionSelect");
  versionSelect.addEventListener("change", () => {
    const v = versions[Number(versionSelect.value)] || initial;
    document.getElementById("modalPrice").textContent = v.price || car.price;
    document.getElementById("specEngine").textContent = v.engine || car.engine;
    document.getElementById("specPower").textContent = v.power || car.power;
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

searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  renderCars();
});

yearFilter.addEventListener("change", (e) => {
  activeYear = e.target.value;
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
  activeYear = "Todos";
  searchTerm = "";
  searchInput.value = "";
  yearFilter.value = "Todos";
  filterButtons.forEach((b) => b.classList.toggle("active", b.dataset.category === "Todos"));
  renderCars();
});

carsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".car-card");
  if (card) openModal(card.dataset.id);
});

carsGrid.addEventListener("keydown", (e) => {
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

renderCars();

// --- Abas, Comparativo e Consultor IA ---
const tabButtons = document.querySelectorAll(".tab-btn");
const catalogSection = document.getElementById("catalogSection");
const catalogControls = document.getElementById("catalogControls");
const compareSection = document.getElementById("compareSection");
const aiSection = document.getElementById("aiSection");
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
    aiSection.classList.toggle("hidden", tab !== "ai");
  });
});

function initCompare() {
  const options = cars
    .map((c) => `<option value="${c.id}">${c.brand} ${c.model} (${c.category})</option>`)
    .join("");
  compareCarA.innerHTML = options;
  compareCarB.innerHTML = options;
  compareCarA.value = String(cars[0].id);
  compareCarB.value = String(cars[cars.length - 1].id);
  renderCompare();
}

function renderCompare() {
  const carA = cars.find((c) => c.id === Number(compareCarA.value));
  const carB = cars.find((c) => c.id === Number(compareCarB.value));
  if (!carA || !carB) return;

  const sA = getCarSummary(carA);
  const sB = getCarSummary(carB);

  const priceWinnerA = sA.priceValue < sB.priceValue;
  const priceWinnerB = sB.priceValue < sA.priceValue;
  const maintWinnerA = sA.maintenanceValue < sB.maintenanceValue;
  const maintWinnerB = sB.maintenanceValue < sA.maintenanceValue;

  const totalA = sA.priceValue + sA.maintenanceValue * 3;
  const totalB = sB.priceValue + sB.maintenanceValue * 3;

  let verdictText = "";
  if (carA.id === carB.id) {
    verdictText = "Selecione dois modelos diferentes para ver o veredito de custo-benefício.";
  } else if (totalA < totalB) {
    const diff = (totalB - totalA).toLocaleString("pt-BR");
    verdictText = `<strong>${carA.brand} ${carA.model}</strong> vale mais a pena no custo-benefício! Considerando compra + 3 anos de manutenção, você economiza cerca de <strong>R$ ${diff}</strong> em relação ao ${carB.brand} ${carB.model}.`;
  } else {
    const diff = (totalA - totalB).toLocaleString("pt-BR");
    verdictText = `<strong>${carB.brand} ${carB.model}</strong> vale mais a pena no custo-benefício! Considerando compra + 3 anos de manutenção, você economiza cerca de <strong>R$ ${diff}</strong> em relação ao ${carA.brand} ${carA.model}.`;
  }

  verdictBox.innerHTML = `<h3>Veredito Custo-Benefício</h3><p>${verdictText}</p>`;

  compareTableWrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Especificação</th>
          <th>${carA.brand} ${carA.model}</th>
          <th>${carB.brand} ${carB.model}</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Preço estimado</td><td class="${priceWinnerA ? "winner" : ""}">${sA.price}</td><td class="${priceWinnerB ? "winner" : ""}">${sB.price}</td></tr>
        <tr><td>Manutenção anual est.</td><td class="${maintWinnerA ? "winner" : ""}">${sA.maintenance}</td><td class="${maintWinnerB ? "winner" : ""}">${sB.maintenance}</td></tr>
        <tr><td>Motor</td><td>${sA.engine}</td><td>${sB.engine}</td></tr>
        <tr><td>Potência</td><td>${sA.power}</td><td>${sB.power}</td></tr>
        <tr><td>Consumo / Autonomia</td><td>${sA.consumption}</td><td>${sB.consumption}</td></tr>
      </tbody>
    </table>
  `;
}

compareCarA.addEventListener("change", renderCompare);
compareCarB.addEventListener("change", renderCompare);
initCompare();

// --- Consultor IA ---
const aiRecommendBtn = document.getElementById("aiRecommendBtn");
const aiResults = document.getElementById("aiResults");

aiRecommendBtn.addEventListener("click", () => {
  const budget = Number(document.getElementById("aiBudget").value);
  const enginePref = document.getElementById("aiEngine").value;
  const purpose = document.getElementById("aiPurpose").value;
  const catPref = document.getElementById("aiCategory").value;

  const scored = cars.map((car) => {
    const s = getCarSummary(car);
    let score = 0;
    const reasons = [];

    if (s.priceValue <= budget) {
      score += 40;
      reasons.push("dentro do seu orçamento");
    }
    if (catPref === "Qualquer" || car.category === catPref) {
      score += 30;
      if (catPref !== "Qualquer") reasons.push(`categoria ${car.category}`);
    }
    if (enginePref === "Qualquer" || s.engine.toLowerCase().includes(enginePref.toLowerCase())) {
      score += 20;
      if (enginePref !== "Qualquer") reasons.push(`motorização ${enginePref}`);
    }
    if (purpose === "economia" && s.maintenanceValue <= 3600) {
      score += 15;
      reasons.push("baixa manutenção anual");
    } else if (purpose === "familia" && (car.category === "SUV" || car.category === "Sedan")) {
      score += 15;
      reasons.push("bom espaço para família e viagens");
    } else if (purpose === "esporte" && (car.category === "Esportivo" || parseInt(s.power, 10) >= 180)) {
      score += 15;
      reasons.push("alta potência e desempenho");
    } else if (purpose === "cidade" && (car.category === "Hatch" || car.category === "Elétrico")) {
      score += 15;
      reasons.push("ágil para o trânsito urbano");
    }

    return { car, summary: s, score, reasons };
  });

  scored.sort((a, b) => b.score - a.score);
  const top3 = scored.slice(0, 3);

  aiResults.innerHTML = top3
    .map(
      ({ car, summary, score, reasons }) => `
      <div class="ai-rec-card">
        <span class="ai-match-badge">${Math.min(score, 100)}% compatível</span>
        <h3>${car.brand} ${car.model} (${car.category})</h3>
        <p style="color:var(--text-muted);font-size:0.88rem;">
          ${reasons.length > 0 ? "Destaque: " + reasons.join(", ") + "." : "Boa opção geral do catálogo."}
        </p>
        <div style="font-weight:700;color:#60a5fa;">${summary.price} • ${summary.engine} (${summary.power})</div>
        <button class="btn-details" type="button" onclick="openModal(${car.id})">Ver em 3D</button>
      </div>
    `
    )
    .join("");
});

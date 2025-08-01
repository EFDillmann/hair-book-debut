import { Salon } from "../interfaces/salon.interface";

export const salons: Salon[] = [
  {
    "id": 1,
    "name": "Elegance Barbershop",
    "description": "Barbería clásica con un toque moderno.",
    "service": [
      { "type": "cut", "price": 25 },
      { "type": "beard", "price": 15 }
    ],
    "location": {
      "state": "Buenos Aires",
      "city": "Capital Federal",
      "hood": "Palermo",
      "address": "Av. Santa Fe 3450"
    }
  },
  {
    "id": 2,
    "name": "Urban Hair Studio",
    "description": "Expertos en cortes y coloración de vanguardia.",
    "service": [
      { "type": "cut", "price": 30 },
      { "type": "color", "price": 75 },
      { "type": "wash", "price": 10 }
    ],
    "location": {
      "state": "Buenos Aires",
      "city": "La Plata",
      "hood": "Centro",
      "address": "Calle 49 #872"
    }
  },
  {
    "id": 3,
    "name": "The Golden Scissors",
    "description": "Cortes de pelo y afeitados de barba de lujo.",
    "service": [
      { "type": "cut", "price": 28 },
      { "type": "beard", "price": 18 }
    ],
    "location": {
      "state": "Córdoba",
      "city": "Córdoba",
      "hood": "Nueva Córdoba",
      "address": "Bv. Chacabuco 1200"
    }
  },
  {
    "id": 4,
    "name": "Fresh Cuts Salon",
    "description": "Servicios de barbería rápidos y de alta calidad.",
    "service": [
      { "type": "cut", "price": 20 },
      { "type": "wash", "price": 8 }
    ],
    "location": {
      "state": "Santa Fe",
      "city": "Rosario",
      "hood": "Pichincha",
      "address": "Salta 2580"
    }
  },
  {
    "id": 5,
    "name": "Glamour Hair & Beauty",
    "description": "Transformaciones de color y estilo para mujeres.",
    "service": [
      { "type": "cut", "price": 40 },
      { "type": "color", "price": 120 },
      { "type": "wash", "price": 15 }
    ],
    "location": {
      "state": "Mendoza",
      "city": "Mendoza",
      "hood": "Centro",
      "address": "San Martín 1500"
    }
  },
  {
    "id": 6,
    "name": "Classic Barber Co.",
    "description": "Estilo atemporal y cuidado para el hombre actual.",
    "service": [
      { "type": "cut", "price": 22 },
      { "type": "beard", "price": 20 }
    ],
    "location": {
      "state": "Buenos Aires",
      "city": "Capital Federal",
      "hood": "Recoleta",
      "address": "Ayacucho 1980"
    }
  },
  {
    "id": 7,
    "name": "Stylish Locks",
    "description": "Cortes y tratamientos para todo tipo de cabello.",
    "service": [
      { "type": "cut", "price": 35 },
      { "type": "wash", "price": 12 }
    ],
    "location": {
      "state": "Tucumán",
      "city": "San Miguel de Tucumán",
      "hood": "Barrio Norte",
      "address": "24 de Septiembre 780"
    }
  },
  {
    "id": 8,
    "name": "The Modern Cut",
    "description": "Tendencias de corte y coloración innovadoras.",
    "service": [
      { "type": "cut", "price": 32 },
      { "type": "color", "price": 90 }
    ],
    "location": {
      "state": "Chaco",
      "city": "Resistencia",
      "hood": "Centro",
      "address": "Av. 9 de Julio 500"
    }
  },
  {
    "id": 9,
    "name": "Gentlemen's Quarters",
    "description": "Experiencia de afeitado y corte para caballeros.",
    "service": [
      { "type": "cut", "price": 27 },
      { "type": "beard", "price": 22 }
    ],
    "location": {
      "state": "Salta",
      "city": "Salta",
      "hood": "Tres Cerritos",
      "address": "Av. Reyes Católicos 1800"
    }
  },
  {
    "id": 10,
    "name": "Blossom Salon",
    "description": "Especialistas en color y cuidado capilar.",
    "service": [
      { "type": "cut", "price": 45 },
      { "type": "color", "price": 150 },
      { "type": "wash", "price": 20 }
    ],
    "location": {
      "state": "Río Negro",
      "city": "Bariloche",
      "hood": "Centro",
      "address": "Mitre 650"
    }
  },
  {
    "id": 11,
    "name": "Precision Barbers",
    "description": "Cortes definidos y afeitados impecables.",
    "service": [
      { "type": "cut", "price": 26 },
      { "type": "beard", "price": 17 }
    ],
    "location": {
      "state": "Buenos Aires",
      "city": "Capital Federal",
      "hood": "Belgrano",
      "address": "Cabildo 2100"
    }
  },
  {
    "id": 12,
    "name": "Oasis Spa & Salon",
    "description": "Un oasis de belleza y relajación en la ciudad.",
    "service": [
      { "type": "cut", "price": 50 },
      { "type": "color", "price": 180 },
      { "type": "wash", "price": 25 }
    ],
    "location": {
      "state": "Neuquén",
      "city": "Neuquén",
      "hood": "Centro Este",
      "address": "Av. Argentina 800"
    }
  },
  {
    "id": 13,
    "name": "The Hairy Man",
    "description": "Barbería tradicional con servicios de calidad.",
    "service": [
      { "type": "cut", "price": 24 },
      { "type": "beard", "price": 16 }
    ],
    "location": {
      "state": "Chubut",
      "city": "Trelew",
      "hood": "Centro",
      "address": "Belgrano 345"
    }
  },
  {
    "id": 14,
    "name": "Color Pop Studio",
    "description": "Salón especializado en colores vibrantes.",
    "service": [
      { "type": "cut", "price": 38 },
      { "type": "color", "price": 110 }
    ],
    "location": {
      "state": "Corrientes",
      "city": "Corrientes",
      "hood": "Centro",
      "address": "Junín 1234"
    }
  },
  {
    "id": 15,
    "name": "Style Makers",
    "description": "Cortes y peinados modernos para todos.",
    "service": [
      { "type": "cut", "price": 33 },
      { "type": "wash", "price": 11 }
    ],
    "location": {
      "state": "Misiones",
      "city": "Posadas",
      "hood": "Villa Cabello",
      "address": "Av. Roque Pérez 100"
    }
  },
  {
    "id": 16,
    "name": "Vintage Grooming",
    "description": "El estilo retro nunca se vio tan bien.",
    "service": [
      { "type": "cut", "price": 29 },
      { "type": "beard", "price": 21 }
    ],
    "location": {
      "state": "Entre Ríos",
      "city": "Paraná",
      "hood": "Centro",
      "address": "San Martín 900"
    }
  },
  {
    "id": 17,
    "name": "New Look",
    "description": "Un nuevo look para una nueva persona.",
    "service": [
      { "type": "cut", "price": 31 },
      { "type": "color", "price": 85 }
    ],
    "location": {
      "state": "San Juan",
      "city": "San Juan",
      "hood": "Capital",
      "address": "Av. Libertador San Martín 560"
    }
  },
  {
    "id": 18,
    "name": "First Class Cuts",
    "description": "Cortes de primera para clientes exigentes.",
    "service": [
      { "type": "cut", "price": 42 },
      { "type": "beard", "price": 25 },
      { "type": "wash", "price": 18 }
    ],
    "location": {
      "state": "Santa Cruz",
      "city": "Río Gallegos",
      "hood": "Centro",
      "address": "Av. San Martín 1100"
    }
  },
  {
    "id": 19,
    "name": "The Beauty Hub",
    "description": "Tu centro de belleza y bienestar en la ciudad.",
    "service": [
      { "type": "cut", "price": 36 },
      { "type": "color", "price": 100 },
      { "type": "wash", "price": 14 }
    ],
    "location": {
      "state": "San Luis",
      "city": "San Luis",
      "hood": "Juana Koslay",
      "address": "Av. del Viento Chorrillero 450"
    }
  },
  {
    "id": 20,
    "name": "Hairloom",
    "description": "Una tradición de excelencia en cortes de pelo.",
    "service": [
      { "type": "cut", "price": 23 },
      { "type": "beard", "price": 19 }
    ],
    "location": {
      "state": "Jujuy",
      "city": "San Salvador de Jujuy",
      "hood": "Barrio Centro",
      "address": "Belgrano 1050"
    }
  },
  {
    "id": 21,
    "name": "Elegance Barbershop",
    "description": "Barbería clásica con un toque moderno.",
    "service": [
      { "type": "cut", "price": 25 },
      { "type": "beard", "price": 15 }
    ],
    "location": {
      "state": "Buenos Aires",
      "city": "Capital Federal",
      "hood": "Palermo",
      "address": "Av. Santa Fe 3450"
    }
  },
  {
    "id": 22,
    "name": "Urban Hair Studio",
    "description": "Expertos en cortes y coloración de vanguardia.",
    "service": [
      { "type": "cut", "price": 30 },
      { "type": "color", "price": 75 },
      { "type": "wash", "price": 10 }
    ],
    "location": {
      "state": "Buenos Aires",
      "city": "La Plata",
      "hood": "Centro",
      "address": "Calle 49 #872"
    }
  },
  {
    "id": 23,
    "name": "The Golden Scissors",
    "description": "Cortes de pelo y afeitados de barba de lujo.",
    "service": [
      { "type": "cut", "price": 28 },
      { "type": "beard", "price": 18 }
    ],
    "location": {
      "state": "Córdoba",
      "city": "Córdoba",
      "hood": "Nueva Córdoba",
      "address": "Bv. Chacabuco 1200"
    }
  },
  {
    "id": 24,
    "name": "Fresh Cuts Salon",
    "description": "Servicios de barbería rápidos y de alta calidad.",
    "service": [
      { "type": "cut", "price": 20 },
      { "type": "wash", "price": 8 }
    ],
    "location": {
      "state": "Santa Fe",
      "city": "Rosario",
      "hood": "Pichincha",
      "address": "Salta 2580"
    }
  },
  {
    "id": 25,
    "name": "Glamour Hair & Beauty",
    "description": "Transformaciones de color y estilo para mujeres.",
    "service": [
      { "type": "cut", "price": 40 },
      { "type": "color", "price": 120 },
      { "type": "wash", "price": 15 }
    ],
    "location": {
      "state": "Mendoza",
      "city": "Mendoza",
      "hood": "Centro",
      "address": "San Martín 1500"
    }
  },
  {
    "id": 26,
    "name": "Classic Barber Co.",
    "description": "Estilo atemporal y cuidado para el hombre actual.",
    "service": [
      { "type": "cut", "price": 22 },
      { "type": "beard", "price": 20 }
    ],
    "location": {
      "state": "Buenos Aires",
      "city": "Capital Federal",
      "hood": "Recoleta",
      "address": "Ayacucho 1980"
    }
  },
  {
    "id": 27,
    "name": "Stylish Locks",
    "description": "Cortes y tratamientos para todo tipo de cabello.",
    "service": [
      { "type": "cut", "price": 35 },
      { "type": "wash", "price": 12 }
    ],
    "location": {
      "state": "Tucumán",
      "city": "San Miguel de Tucumán",
      "hood": "Barrio Norte",
      "address": "24 de Septiembre 780"
    }
  },
];
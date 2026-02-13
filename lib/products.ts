export type Product = {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
}

export const SAMPLE_PRODUCTS: Product[] = [
  // --- DESAYUNOS Y CLASICOS ---
  {
    id: "des-completo",
    name: "Desayuno Completo Valhalla",
    description: "Plato fuerte + Copa de fruta + Cafe o Jugo.",
    price: 85.0,
    category: "Desayunos",
    image:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "huevos-gusto",
    name: "Huevos al Gusto",
    description: "Revueltos, Rancheros u Omelette. Incluye guarnicion.",
    price: 55.0,
    category: "Desayunos",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "chilaquiles",
    name: "Chilaquiles Valhalla",
    description: "Rojos o Verdes. Con Huevo, Bistec o Pollo.",
    price: 60.0,
    category: "Desayunos",
    image:
      "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "molletes",
    name: "Molletes Clasicos",
    description: "Frijoles, queso gratinado y jamon.",
    price: 35.0,
    category: "Desayunos",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "sandwich",
    name: "Sandwich Tradicional",
    description: "Elige: Huevo, Pechuga de Pavo o Pollo.",
    price: 55.0,
    category: "Desayunos",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=400&auto=format&fit=crop",
  },

  // --- LINEA FITNESS (DIOSES) ---
  {
    id: "huevos-asgard",
    name: "Huevos Asgard",
    description: "Claras extra, espinacas y aguacate (Alto en proteina).",
    price: 45.0,
    category: "Fitness",
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "wrap-jarl",
    name: "Wrap Fitness del Jarl",
    description:
      "Tortilla integral, pollo/pavo/atun, aguacate, huevo y panela.",
    price: 67.0,
    category: "Fitness",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "plato-odin-keto",
    name: "Plato Odin Keto",
    description:
      "Salmon o Pechuga con verduras salteadas en aceite de oliva.",
    price: 75.0,
    category: "Fitness",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "tostadas-valhalla",
    name: "Tostadas Valhalla",
    description: "Sin aceite. Aguacate + Pollo o Huevo + Semillas.",
    price: 43.0,
    category: "Fitness",
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?q=80&w=400&auto=format&fit=crop",
  },

  // --- BOWLS & AVENA ---
  {
    id: "bowl-yogurt-med",
    name: "Bowl de Yogurt (Mediano)",
    description: "Yogurt griego, granola casera, frutas y semillas.",
    price: 38.0,
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1511690743698-d9d18f7e20f1?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "bowl-yogurt-gde",
    name: "Bowl de Yogurt (Grande)",
    description: "Yogurt griego, granola casera, frutas y semillas.",
    price: 50.0,
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "avena-clasica",
    name: "Avena Clasica",
    description: "Cocida con leche vegetal, manzana, platano y semillas.",
    price: 40.0,
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1517673400267-0251440c45dc?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "bowl-odin-prot",
    name: "Bowl Odin (Proteico)",
    description:
      "Yogurt griego, frutos rojos, semillas y proteina vainilla.",
    price: 63.0,
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "avena-ironside",
    name: "Avena Ironside",
    description:
      "Con proteina (Vainilla/Choco), platano, manzana y crema de mani.",
    price: 50.0,
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1495214783159-3503fd1b572d?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "hotcakes-lothbrok",
    name: "Hot Cakes Lothbrok",
    description: "De avena con platano, miel y frutas.",
    price: 53.0,
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=400&auto=format&fit=crop",
  },

  // --- COMIDAS & ENSALADAS ---
  {
    id: "comida-corrida",
    name: "Comida Completa del Dia",
    description: "Incluye: Guarnicion y Agua de temporada.",
    price: 90.0,
    category: "Comidas",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "ensalada-1",
    name: "Ensalada Valhalla (Pollo/Bistec)",
    description: "Mix verde, proteina, frutas, semillas y aderezo.",
    price: 70.0,
    category: "Comidas",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "ensalada-2",
    name: "Ensalada Nordica (Pavo/Queso)",
    description: "Mix verde, pavo, aguacate, panela, semillas.",
    price: 70.0,
    category: "Comidas",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=400&auto=format&fit=crop",
  },

  // --- CAFE & BEBIDAS ---
  {
    id: "cafe-valhalla-med",
    name: "Cafe del Valhalla (Mediano)",
    description: "Americano de grano selecto.",
    price: 35.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "cafe-valhalla-gde",
    name: "Cafe del Valhalla (Grande)",
    description: "Americano de grano selecto.",
    price: 45.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1497515114889-1c06568394ce?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "cafe-ragnar",
    name: "Cafe Ragnar (Espresso)",
    description: "Carga intensa de cafe.",
    price: 40.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "latte-odin-med",
    name: "Latte Odin (Mediano)",
    description: "Cafe, leche texturizada y vainilla.",
    price: 40.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "latte-odin-gde",
    name: "Latte Odin (Grande)",
    description: "Cafe, leche texturizada y vainilla.",
    price: 50.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "choco-skaid",
    name: "Chocolate Skaid",
    description: "Chocolate caliente con canela.",
    price: 30.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "frappe-loky",
    name: "Frappe Loky",
    description: "Cafe, leche, toque dulce y hielo.",
    price: 35.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "agua-norte",
    name: "Agua del Norte (1 Litro)",
    description: "Agua fresca del dia con fruta de temporada.",
    price: 60.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "refresco",
    name: "Refresco",
    description: "Coca-Cola, Manzana o Sprite (Sujeto a disponibilidad).",
    price: 35.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "agua-embotellada",
    name: "Agua Embotellada",
    description: "Natural o Mineral.",
    price: 20.0,
    category: "Bebidas",
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=400&auto=format&fit=crop",
  },

  // --- SMOOTHIES & JUGOS ---
  {
    id: "batido-valhallaroso",
    name: "Batido Valhallaroso",
    description: "Proteina + Leche de Almendra.",
    price: 55.0,
    category: "Smoothies",
    image:
      "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "batido-freyas",
    name: "Batido Freyas",
    description: "Proteina + Leche + Fresa y Frutos Rojos.",
    price: 55.0,
    category: "Smoothies",
    image:
      "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "green-thor",
    name: "Green Thor",
    description: "Espinaca, Jengibre y Pina.",
    price: 55.0,
    category: "Smoothies",
    image:
      "https://images.unsplash.com/photo-1610970881699-44a5587cabec?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "jugos-proteicos",
    name: "Jugos Proteicos",
    description: "Naranja, Verde o Zanahoria.",
    price: 35.0,
    category: "Smoothies",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?q=80&w=400&auto=format&fit=crop",
  },
]

export const categories = [
  { id: "Desayunos", label: "Desayunos" },
  { id: "Fitness", label: "Fitness" },
  { id: "Bowls", label: "Bowls" },
  { id: "Comidas", label: "Comidas" },
  { id: "Bebidas", label: "Bebidas" },
  { id: "Smoothies", label: "Smoothies" },
]

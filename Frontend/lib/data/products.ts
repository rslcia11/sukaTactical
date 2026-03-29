import type { Product, Category } from '@/types'

export const categories: Category[] = [
  {
    id: '1',
    slug: 'chalecos',
    name: 'Chalecos Tácticos',
    description: 'Chalecos balísticos y porta placas de grado profesional',
    image: '/images/categories/chalecos.jpg',
  },
  {
    id: '2',
    slug: 'mochilas',
    name: 'Mochilas y Bolsos',
    description: 'Mochilas tácticas y bolsos de transporte',
    image: '/images/categories/mochilas.jpg',
  },
  {
    id: '3',
    slug: 'accesorios',
    name: 'Accesorios',
    description: 'Fundas, cinturones y accesorios tácticos',
    image: '/images/categories/accesorios.jpg',
  },
  {
    id: '4',
    slug: 'uniformes',
    name: 'Uniformes',
    description: 'Uniformes y ropa táctica profesional',
    image: '/images/categories/uniformes.jpg',
  },
  {
    id: '5',
    slug: 'proteccion',
    name: 'Protección',
    description: 'Equipamiento de protección personal',
    image: '/images/categories/proteccion.jpg',
  },
]

export const products: Product[] = [
  {
    id: '1',
    slug: 'chaleco-tactico-modular-v1',
    name: 'Chaleco Táctico Modular V1',
    description: 'Chaleco táctico modular de alta resistencia con sistema MOLLE completo. Diseñado para operaciones de campo con múltiples configuraciones posibles. Fabricado con materiales de grado militar que garantizan durabilidad y protección. Incluye paneles laterales ajustables y sistema de liberación rápida.',
    shortDescription: 'Chaleco modular con sistema MOLLE completo',
    price: 289.99,
    compareAtPrice: 349.99,
    images: [
      '/images/products/chaleco-1.jpg',
      '/images/products/chaleco-1-2.jpg',
      '/images/products/chaleco-1-3.jpg',
    ],
    category: categories[0],
    brand: 'SUKA Tactical',
    stock: 15,
    sku: 'ST-CV-001',
    specifications: [
      { label: 'Material', value: 'Nylon 1000D Cordura' },
      { label: 'Peso', value: '1.8 kg' },
      { label: 'Tallas', value: 'S - XXL' },
      { label: 'Color', value: 'Negro, Coyote, OD Green' },
      { label: 'Sistema', value: 'MOLLE/PALS' },
    ],
    variants: [
      { id: 'v1', name: 'Negro', type: 'color', value: '#1a1a1a', stock: 8, priceModifier: 0 },
      { id: 'v2', name: 'Coyote', type: 'color', value: '#8b7355', stock: 5, priceModifier: 0 },
      { id: 'v3', name: 'OD Green', type: 'color', value: '#4a5d23', stock: 2, priceModifier: 0 },
    ],
    featured: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-20T14:30:00Z',
  },
  {
    id: '2',
    slug: 'mochila-asalto-36l',
    name: 'Mochila de Asalto 36L',
    description: 'Mochila táctica de asalto con capacidad de 36 litros. Diseño ergonómico con sistema de hidratación compatible. Múltiples compartimentos organizadores y paneles MOLLE para accesorios adicionales. Espaldar acolchado con sistema de ventilación.',
    shortDescription: 'Mochila táctica 36L con sistema de hidratación',
    price: 159.99,
    images: [
      '/images/products/mochila-1.jpg',
      '/images/products/mochila-1-2.jpg',
    ],
    category: categories[1],
    brand: 'SUKA Tactical',
    stock: 23,
    sku: 'ST-BP-001',
    specifications: [
      { label: 'Capacidad', value: '36 Litros' },
      { label: 'Material', value: 'Nylon 900D' },
      { label: 'Dimensiones', value: '50 x 30 x 25 cm' },
      { label: 'Peso', value: '1.2 kg' },
      { label: 'Hidratación', value: 'Compatible hasta 3L' },
    ],
    featured: true,
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-03-18T09:15:00Z',
  },
  {
    id: '3',
    slug: 'cinturon-tactico-cobra',
    name: 'Cinturón Táctico Cobra',
    description: 'Cinturón táctico con hebilla Cobra de liberación rápida. Doble capa de nylon reforzado para máxima durabilidad. Compatible con fundas y accesorios MOLLE. Ajuste infinito para mayor comodidad.',
    shortDescription: 'Cinturón con hebilla Cobra de liberación rápida',
    price: 79.99,
    compareAtPrice: 99.99,
    images: [
      '/images/products/cinturon-1.jpg',
    ],
    category: categories[2],
    brand: 'SUKA Tactical',
    stock: 45,
    sku: 'ST-BT-001',
    specifications: [
      { label: 'Ancho', value: '4.5 cm' },
      { label: 'Material', value: 'Nylon reforzado' },
      { label: 'Hebilla', value: 'AustriAlpin Cobra' },
      { label: 'Tallas', value: 'S - XXL' },
    ],
    variants: [
      { id: 'v1', name: 'Negro', type: 'color', value: '#1a1a1a', stock: 20, priceModifier: 0 },
      { id: 'v2', name: 'Coyote', type: 'color', value: '#8b7355', stock: 15, priceModifier: 0 },
      { id: 'v3', name: 'Ranger Green', type: 'color', value: '#5e6b4a', stock: 10, priceModifier: 0 },
    ],
    featured: true,
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-03-15T11:45:00Z',
  },
  {
    id: '4',
    slug: 'uniforme-combate-g3',
    name: 'Uniforme de Combate G3',
    description: 'Uniforme de combate de tercera generación con diseño avanzado para operaciones tácticas. Incluye pantalón y camisa con refuerzos en rodillas y codos. Tela ripstop de alta resistencia con tratamiento antimicrobiano.',
    shortDescription: 'Set completo de uniforme táctico G3',
    price: 199.99,
    images: [
      '/images/products/uniforme-1.jpg',
      '/images/products/uniforme-1-2.jpg',
    ],
    category: categories[3],
    brand: 'SUKA Tactical',
    stock: 12,
    sku: 'ST-UF-001',
    specifications: [
      { label: 'Material', value: 'Ripstop 65/35' },
      { label: 'Incluye', value: 'Pantalón + Camisa' },
      { label: 'Tallas', value: 'XS - XXXL' },
      { label: 'Tratamiento', value: 'Antimicrobiano' },
    ],
    featured: false,
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-03-10T16:20:00Z',
  },
  {
    id: '5',
    slug: 'rodilleras-tacticas-pro',
    name: 'Rodilleras Tácticas Pro',
    description: 'Rodilleras de protección profesional con carcasa de polímero reforzado y acolchado de espuma de alta densidad. Sistema de sujeción ajustable con correas elásticas. Diseño de bajo perfil para movilidad óptima.',
    shortDescription: 'Rodilleras profesionales de alto impacto',
    price: 59.99,
    images: [
      '/images/products/rodilleras-1.jpg',
    ],
    category: categories[4],
    brand: 'SUKA Tactical',
    stock: 30,
    sku: 'ST-KP-001',
    specifications: [
      { label: 'Carcasa', value: 'Polímero reforzado' },
      { label: 'Acolchado', value: 'Espuma HD' },
      { label: 'Ajuste', value: 'Correas elásticas' },
      { label: 'Peso par', value: '380g' },
    ],
    featured: false,
    createdAt: '2024-02-15T10:00:00Z',
    updatedAt: '2024-03-05T10:00:00Z',
  },
  {
    id: '6',
    slug: 'porta-placas-carrier-elite',
    name: 'Porta Placas Carrier Elite',
    description: 'Porta placas de grado profesional compatible con placas balísticas estándar NIJ. Sistema de liberación rápida lateral y cummerbund ajustable. Diseño minimalista con cobertura MOLLE completa.',
    shortDescription: 'Porta placas profesional con liberación rápida',
    price: 349.99,
    compareAtPrice: 429.99,
    images: [
      '/images/products/portaplacas-1.jpg',
      '/images/products/portaplacas-1-2.jpg',
    ],
    category: categories[0],
    brand: 'SUKA Tactical',
    stock: 8,
    sku: 'ST-PC-001',
    specifications: [
      { label: 'Compatibilidad', value: 'Placas SAPI/ESAPI' },
      { label: 'Material', value: 'Nylon 500D Cordura' },
      { label: 'Liberación', value: 'ROC Quick Release' },
      { label: 'Tallas', value: 'M - XL' },
    ],
    variants: [
      { id: 'v1', name: 'Negro', type: 'color', value: '#1a1a1a', stock: 4, priceModifier: 0 },
      { id: 'v2', name: 'Multicam', type: 'color', value: '#6b5b3f', stock: 4, priceModifier: 20 },
    ],
    featured: true,
    createdAt: '2024-01-25T10:00:00Z',
    updatedAt: '2024-03-22T08:30:00Z',
  },
  {
    id: '7',
    slug: 'bolso-medico-ifak',
    name: 'Bolso Médico IFAK',
    description: 'Kit de primeros auxilios individual (IFAK) con bolso táctico MOLLE. Incluye compartimentos organizados para suministros médicos esenciales. Diseño de acceso rápido con panel de apertura completa.',
    shortDescription: 'Kit IFAK con bolso táctico completo',
    price: 89.99,
    images: [
      '/images/products/ifak-1.jpg',
    ],
    category: categories[2],
    brand: 'SUKA Tactical',
    stock: 18,
    sku: 'ST-IF-001',
    specifications: [
      { label: 'Dimensiones', value: '20 x 15 x 8 cm' },
      { label: 'Material', value: 'Nylon 500D' },
      { label: 'Montaje', value: 'MOLLE/Cinturón' },
      { label: 'Apertura', value: 'Panel completo' },
    ],
    featured: false,
    createdAt: '2024-02-20T10:00:00Z',
    updatedAt: '2024-03-12T14:00:00Z',
  },
  {
    id: '8',
    slug: 'guantes-tacticos-assault',
    name: 'Guantes Tácticos Assault',
    description: 'Guantes tácticos de asalto con protección de nudillos y palma reforzada. Material transpirable con dedos táctiles compatibles con pantallas. Cierre de velcro ajustable en muñeca.',
    shortDescription: 'Guantes de asalto con protección completa',
    price: 49.99,
    images: [
      '/images/products/guantes-1.jpg',
    ],
    category: categories[4],
    brand: 'SUKA Tactical',
    stock: 35,
    sku: 'ST-GL-001',
    specifications: [
      { label: 'Material', value: 'Cuero sintético + Nylon' },
      { label: 'Protección', value: 'Nudillos TPR' },
      { label: 'Touch Screen', value: 'Sí (índice y pulgar)' },
      { label: 'Tallas', value: 'S - XXL' },
    ],
    variants: [
      { id: 'v1', name: 'Negro', type: 'color', value: '#1a1a1a', stock: 20, priceModifier: 0 },
      { id: 'v2', name: 'Coyote', type: 'color', value: '#8b7355', stock: 15, priceModifier: 0 },
    ],
    featured: false,
    createdAt: '2024-02-25T10:00:00Z',
    updatedAt: '2024-03-08T11:30:00Z',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category.slug === categorySlug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.category.name.toLowerCase().includes(lowercaseQuery)
  )
}

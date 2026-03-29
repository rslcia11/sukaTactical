export const SITE_CONFIG = {
  name: 'SUKA Tactical',
  description: 'Equipamiento táctico profesional de grado militar',
  url: 'https://sukatactical.com',
  contact: {
    email: 'contacto@sukatactical.com',
    phone: '+52 55 1234 5678',
    address: 'Ciudad de México, México',
  },
  social: {
    instagram: 'https://instagram.com/sukatactical',
    facebook: 'https://facebook.com/sukatactical',
  },
}

export const SHIPPING_THRESHOLD = 299 // Free shipping above this amount

export const TAX_RATE = 0.16 // 16% IVA

export const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/productos', label: 'Productos' },
  { href: '/nosotros', label: 'Nosotros' },
]

export const FOOTER_LINKS = {
  productos: [
    { href: '/productos?category=chalecos', label: 'Chalecos Tácticos' },
    { href: '/productos?category=mochilas', label: 'Mochilas' },
    { href: '/productos?category=accesorios', label: 'Accesorios' },
    { href: '/productos?category=uniformes', label: 'Uniformes' },
    { href: '/productos?category=proteccion', label: 'Protección' },
  ],
  empresa: [
    { href: '/nosotros', label: 'Sobre Nosotros' },
    { href: '/contacto', label: 'Contacto' },
    { href: '/distribuidores', label: 'Distribuidores' },
  ],
  soporte: [
    { href: '/envios', label: 'Envíos' },
    { href: '/devoluciones', label: 'Devoluciones' },
    { href: '/garantia', label: 'Garantía' },
    { href: '/faq', label: 'Preguntas Frecuentes' },
  ],
  legal: [
    { href: '/privacidad', label: 'Privacidad' },
    { href: '/terminos', label: 'Términos y Condiciones' },
  ],
}

// src/constants/products.ts

export type Product = {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
};

const products: Product[] = [
  {
    id: '1',
    nombre: 'Zapatillas Deportivas',
    precio: 59.99,
    imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  },
  {
    id: '2',
    nombre: 'Reloj Inteligente',
    precio: 129.9,
    imagen: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
  {
    id: '3',
    nombre: 'Auriculares Bluetooth',
    precio: 39.5,
    imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '4',
    nombre: 'Mochila Urbana',
    precio: 45.0,
    imagen: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: '5',
    nombre: 'Cámara Digital',
    precio: 210.0,
    imagen: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
  },
];

export default products;

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}


@Component({
  standalone:true,
  selector: 'app-producto',
  imports: [CommonModule],
  templateUrl: './producto.html',
  styleUrl: './producto.scss',
})
export class PRODUCTO {
products: Product[] = [
  {
    id: 1,
    name: 'Laptop Gamer',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
    description: 'Laptop potente para gaming y tareas exigentes.'
  },
  {
    id: 2,
    name: 'Mouse Inalámbrico',
    price: 120,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80',
    description: 'Mouse ergonómico y preciso.'
  },
  {
    id: 3,
    name: 'Audífonos Bluetooth',
    price: 180,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    description: 'Sonido HD con cancelación de ruido.'
  },
  {
    id: 4,
    name: 'Teclado Mecánico RGB',
    price: 320,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    description: 'Teclado mecánico con iluminación RGB personalizable.'
  },
  {
    id: 5,
    name: 'Monitor 27" Full HD',
    price: 950,
    image: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=600&q=80',
    description: 'Monitor de 27 pulgadas con alta resolución y tasa de refresco.'
  },
  {
    id: 6,
    name: 'Silla Gamer Ergonómica',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1598300056393-4aac492f4344?auto=format&fit=crop&w=600&q=80',
    description: 'Silla cómoda con soporte lumbar y ajustes completos.'
  },
  {
    id: 7,
    name: 'Disco SSD 1TB',
    price: 520,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
    description: 'Almacenamiento rápido para mejorar el rendimiento del sistema.'
  },
  {
    id: 8,
    name: 'Cámara Web Full HD',
    price: 260,
    image: 'https://images.unsplash.com/photo-1629429407759-01cd3d7cfb38?auto=format&fit=crop&w=600&q=80',
    description: 'Cámara ideal para videollamadas y streaming.'
  },
  {
    id: 9,
    name: 'Parlantes Bluetooth',
    price: 340,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80',
    description: 'Parlantes portátiles con sonido potente.'
  },
  {
    id: 10,
    name: 'Smartwatch Deportivo',
    price: 420,
    image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=600&q=80',
    description: 'Reloj inteligente con monitoreo de actividad física.'
  },
  {
    id: 11,
    name: 'Power Bank 20000mAh',
    price: 210,
    image: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=600&q=80',
    description: 'Batería portátil de alta capacidad para tus dispositivos.'
  },
  {
    id: 12,
    name: 'Router WiFi 6',
    price: 480,
    image: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=600&q=80',
    description: 'Conexión estable y rápida con tecnología WiFi 6.'
  }
];

addToCart(product: Product) {
  console.log('Producto agregado:', product);
}
  
}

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
      image: 'https://via.placeholder.com/200',
      description: 'Laptop potente para gaming y tareas exigentes.'
    },
    {
      id: 2,
      name: 'Mouse Inalámbrico',
      price: 120,
      image: 'https://via.placeholder.com/200',
      description: 'Mouse ergonómico y preciso.'
    },
    {
      id: 3,
      name: 'Audífonos Bluetooth',
      price: 180,
      image: 'https://via.placeholder.com/200',
      description: 'Sonido HD con cancelación de ruido.'
    }
  ];

  addToCart(product: Product) {
    console.log('Producto agregado:', product);
  }
}

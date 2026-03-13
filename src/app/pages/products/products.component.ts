import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
}

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  readonly serverTime = new Date().toISOString();

  readonly products: Product[] = [
    { id: 1, name: 'Angular 19 Course', price: '4 990 ₽', category: 'Обучение' },
    { id: 2, name: 'RxJS Deep Dive', price: '2 490 ₽', category: 'Обучение' },
    { id: 3, name: 'SSR + ISR Masterclass', price: '3 990 ₽', category: 'Обучение' },
    { id: 4, name: 'TypeScript Pro', price: '1 990 ₽', category: 'Книги' },
    { id: 5, name: 'Angular DevTools License', price: '990 ₽', category: 'Инструменты' },
    { id: 6, name: 'esbuild + Vite Guide', price: '1 490 ₽', category: 'Книги' },
  ];
}

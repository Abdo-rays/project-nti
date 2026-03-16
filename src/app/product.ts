export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
  
  ];

  getProducts(page: number = 1, limit: number = 6): { products: Product[], total: number } {
    const start = (page - 1) * limit;
    const end = start + limit;
    return {
      products: this.products.slice(start, end),
      total: this.products.length
    };
  }

  getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}

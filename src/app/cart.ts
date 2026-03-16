import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './services/meals.service';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private items: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  public cart$ = this.cartSubject.asObservable();

  addToCart(product: Product) {
    const existingItem = this.items.find(item => item.product.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
    this.cartSubject.next([...this.items]);
  }

  getItems(): CartItem[] {
    return this.items;
  }

  getTotal(): number {
    return this.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }

  removeItem(productId: string) {
    this.items = this.items.filter(item => item.product.id !== productId);
    this.cartSubject.next([...this.items]);
  }

  clearCart() {
    this.items = [];
    this.cartSubject.next([...this.items]);
  }

  getItemCount(): number {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }
}

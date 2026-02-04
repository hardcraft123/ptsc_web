import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartKey = 'nearest_size_cart';
  private cart: any[] = [];

  constructor() {
    this.cart = JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  getCart() {
    return this.cart;
  }

  addToCart(item: any) {
    this.cart.push(item);
    this.save();
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
    this.save();
  }

  clearCart() {
    this.cart = [];
    this.save();
  }

  isItemExists(stockId: any): boolean {
    return this.cart.some(i => i.stock_id === stockId);
  }

  private save() {
    localStorage.setItem(this.cartKey, JSON.stringify(this.cart));
  }
}

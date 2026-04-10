import { Injectable, signal, computed } from '@angular/core';
import { Product, Variant } from '../models/product.model';
import { MOCK_PRODUCTS } from '../../data/mock-products';

export interface CartItem {
  id: string;
  product: Product;
  variant: Variant;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly STORAGE_KEY = 'inkafarma_cart';

  readonly items = signal<CartItem[]>(this.loadFromStorage());

  readonly itemCount = computed(() =>
    this.items().reduce((total, item) => total + item.quantity, 0)
  );

  readonly total = computed(() =>
    this.items().reduce((total, item) => total + item.variant.price * item.quantity, 0)
  );

  addToCart(product: Product, variant: Variant, quantity: number = 1): void {
    const currentItems = this.items();
    const existingIndex = currentItems.findIndex(
      (item) => item.product.id === product.id && item.variant.id === variant.id
    );

    if (existingIndex >= 0) {
      const updated = [...currentItems];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + quantity,
      };
      this.items.set(updated);
    } else {
      const newItem: CartItem = {
        id: `${product.id}-${variant.id}`,
        product,
        variant,
        quantity,
      };
      this.items.set([...currentItems, newItem]);
    }
    this.saveToStorage();
  }

  removeFromCart(itemId: string): void {
    this.items.set(this.items().filter((item) => item.id !== itemId));
    this.saveToStorage();
  }

  updateQuantity(itemId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(itemId);
      return;
    }
    const updated = this.items().map((item) =>
      item.id === itemId ? { ...item, quantity } : item
    );
    this.items.set(updated);
    this.saveToStorage();
  }

  clearCart(): void {
    this.items.set([]);
    this.saveToStorage();
  }

  private saveToStorage(): void {
    try {
      const simplified = this.items().map((item) => ({
        productId: item.product.id,
        variantId: item.variant.id,
        quantity: item.quantity,
      }));
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(simplified));
    } catch {
      // localStorage not available (SSR)
    }
  }

  private loadFromStorage(): CartItem[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (!data) return [];
      const simplified = JSON.parse(data) as Array<{
        productId: string;
        variantId: string;
        quantity: number;
      }>;
      return simplified
        .map((entry) => {
          const product = MOCK_PRODUCTS.find((p) => p.id === entry.productId);
          if (!product) return null;
          const variant = product.variants.find((v) => v.id === entry.variantId);
          if (!variant) return null;
          return {
            id: `${product.id}-${variant.id}`,
            product,
            variant,
            quantity: entry.quantity,
          } as CartItem;
        })
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  }
}

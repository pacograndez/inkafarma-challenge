import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { MOCK_PRODUCTS } from '../../data/mock-products';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly products = signal<Product[]>(MOCK_PRODUCTS);

  readonly allProducts = computed(() => this.products());

  getProducts(): Promise<Product[]> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() < 0.05) {
          reject(new Error('Error de conexión. Por favor, intente nuevamente.'));
          return;
        }
        resolve(this.products());
      }, 800);
    });
  }

  getProductBySlug(slug: string): Promise<Product | undefined> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() < 0.03) {
          reject(new Error('No se pudo cargar el producto. Intente nuevamente.'));
          return;
        }
        const product = this.products().find((p) => p.slug === slug);
        resolve(product);
      }, 600);
    });
  }

  getRelatedProducts(productId: string): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = this.products().find((p) => p.id === productId);
        if (!product) {
          resolve([]);
          return;
        }
        const related = this.products().filter((p) =>
          product.relatedProductIds.includes(p.id)
        );
        resolve(related);
      }, 400);
    });
  }

  getProductsByCategory(category: string): Promise<Product[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.products().filter((p) => p.category === category));
      }, 500);
    });
  }
}

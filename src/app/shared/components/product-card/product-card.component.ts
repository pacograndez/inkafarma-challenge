import { Component, ChangeDetectionStrategy, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CurrencyPenPipe } from '../../pipes/currency-pen.pipe';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyPenPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-card.component.html',
  styles: [`
    :host {
      display: block;
      position: relative;
    }
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `],
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  private readonly cartService = inject(CartService);

  getDiscount(): number {
    const p = this.product();
    if (!p.promoPrice) return 0;
    return Math.round(((p.regularPrice - p.promoPrice) / p.regularPrice) * 100);
  }

  getCardDiscount(): number {
    const p = this.product();
    if (!p?.cardPrice) return 0;
    return Math.round(((p.regularPrice - p.cardPrice) / p.regularPrice) * 100);
  }

  onAddToCart(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const p = this.product();
    const selectedVariant = p.variants.find((v) => v.selected) ?? p.variants[0];
    this.cartService.addToCart(p, selectedVariant);
  }
}

import {
  Component,
  ChangeDetectionStrategy,
  signal,
  computed,
  inject,
  input,
  effect,
} from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product, Variant, Breadcrumb } from '../../core/models/product.model';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { AccordionComponent } from '../../shared/components/accordion/accordion.component';
import { CarouselComponent } from '../../shared/components/carousel/carousel.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { LoadingSkeletonComponent } from '../../shared/components/loading-skeleton/loading-skeleton.component';
import { ErrorStateComponent } from '../../shared/components/error-state/error-state.component';
import { CurrencyPenPipe } from '../../shared/pipes/currency-pen.pipe';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    BreadcrumbComponent,
    AccordionComponent,
    CarouselComponent,
    ProductCardComponent,
    LoadingSkeletonComponent,
    ErrorStateComponent,
    CurrencyPenPipe,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-detail.component.html',
  styles: [`
    @keyframes fade-in {
      from { opacity: 0; transform: translateY(-5px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fade-in 0.3s ease-out;
    }
  `],
})
export class ProductDetailComponent {
  readonly slug = input<string>('');

  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  readonly product = signal<Product | null>(null);
  readonly relatedProducts = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly selectedImageIndex = signal(0);
  readonly selectedVariant = signal<Variant | null>(null);
  readonly addedToCart = signal(false);

  readonly selectedImage = computed(() => {
    const p = this.product();
    if (!p) return '';
    return p.images[this.selectedImageIndex()] ?? p.images[0];
  });

  readonly breadcrumbs = computed<Breadcrumb[]>(() => {
    const p = this.product();
    if (!p) return [];
    return [
      { label: 'Inicio', url: '/' },
      { label: p.category, url: '/' },
      { label: p.subcategory, url: '/' },
    ];
  });

  constructor() {
    effect(() => {
      this.loadProduct();
    })
  }

  loadProduct(): void {
    const slugValue = this.slug();
    if (!slugValue) return;

    this.loading.set(true);
    this.error.set(null);

    this.productService.getProductBySlug(slugValue).then(
      (product) => {
        if (product) {
          this.product.set(product);
          this.selectedVariant.set(product.variants.find((v) => v.selected) ?? product.variants[0]);
          this.selectedImageIndex.set(0);

          this.titleService.setTitle(`${product.name} | Inkafarma`);
          this.metaService.updateTag({
            name: 'description',
            content: product.shortDescription,
          });

          // Load related products
          this.productService.getRelatedProducts(product.id).then((related) => {
            this.relatedProducts.set(related);
          });
        }
        this.loading.set(false);
      },
      (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      }
    );
  }

  selectImage(index: number): void {
    this.selectedImageIndex.set(index);
  }

  selectVariant(variant: Variant): void {
    this.selectedVariant.set(variant);
  }

  addToCart(): void {
    const p = this.product();
    const v = this.selectedVariant();
    if (!p || !v) return;

    this.cartService.addToCart(p, v);
    this.addedToCart.set(true);
    setTimeout(() => this.addedToCart.set(false), 2000);
  }

  getDiscount(): number {
    const p = this.product();
    if (!p?.promoPrice) return 0;
    return Math.round(((p.regularPrice - p.promoPrice) / p.regularPrice) * 100);
  }

  getCardDiscount(): number {
    const p = this.product();
    if (!p?.cardPrice) return 0;
    return Math.round(((p.regularPrice - p.cardPrice) / p.regularPrice) * 100);
  }
}

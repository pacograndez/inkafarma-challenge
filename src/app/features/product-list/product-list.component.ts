import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { LoadingSkeletonComponent } from '../../shared/components/loading-skeleton/loading-skeleton.component';
import { ErrorStateComponent } from '../../shared/components/error-state/error-state.component';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent, LoadingSkeletonComponent, ErrorStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-list.component.html',
})
export class ProductListComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly skeletonItems = Array.from({ length: 8 }, (_, i) => i);

  ngOnInit(): void {
    this.titleService.setTitle('Inkafarma - Tu farmacia de confianza | Productos');
    this.metaService.updateTag({
      name: 'description',
      content: 'Encuentra medicamentos, productos de cuidado personal y bienestar al mejor precio en Inkafarma. Envío a domicilio.',
    });
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);
    this.productService.getProducts().then(
      (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      (err) => {
        this.error.set(err.message);
        this.loading.set(false);
      }
    );
  }
}

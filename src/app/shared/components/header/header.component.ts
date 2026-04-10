import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styles: [`
    :host {
      display: block;
    }
    @keyframes bounce-once {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.3); }
    }
    .animate-bounce-once {
      animation: bounce-once 0.3s ease-in-out;
    }
  `],
})
export class HeaderComponent {
  readonly cartService = inject(CartService);

  readonly categories = [
    'Dermocosmética',
    'Farmacia',
    'Bienestar',
    'Infantil',
    'Fotoprotección',
    'Inkaclub',
    'Tienda 24 hrs.',
    'Catálogos',
  ];
}

import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div class="w-20 h-20 bg-price-promo/10 rounded-full flex items-center justify-center mb-6">
        <svg class="w-10 h-10 text-price-promo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"/>
        </svg>
      </div>
      <h3 class="text-lg font-semibold text-secondary mb-2">{{ title() }}</h3>
      <p class="text-sm text-text-muted mb-6 max-w-md">{{ message() }}</p>
      <button (click)="retry.emit()" class="btn-primary">
        <span class="flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
          </svg>
          Intentar de nuevo
        </span>
      </button>
    </div>
  `,
})
export class ErrorStateComponent {
  readonly title = input('¡Oops! Algo salió mal');
  readonly message = input('No pudimos cargar la información. Por favor, inténtalo de nuevo.');
  readonly retry = output<void>();
}

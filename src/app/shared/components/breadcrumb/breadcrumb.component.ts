import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../../core/models/product.model';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav aria-label="Breadcrumb" class="py-3">
      <ol class="flex items-center gap-1.5 text-sm flex-wrap">
        @for (crumb of items(); track crumb.url; let last = $last) {
          <li class="flex items-center gap-1.5">
            @if (!last) {
              <a [routerLink]="crumb.url" class="text-[#1A8FF1] hover:underline">{{ crumb.label }}</a>
              <svg class="w-3 h-3 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            } @else {
              <span class="text-text-muted">{{ crumb.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
})
export class BreadcrumbComponent {
  readonly items = input.required<Breadcrumb[]>();
}

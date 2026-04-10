import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

@Component({
  selector: 'app-accordion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="border-b border-border">
      <button
        (click)="toggle()"
        class="w-full flex items-center justify-between py-4 px-1 text-left hover:text-primary transition-colors group"
        [attr.aria-expanded]="isOpen()"
        [attr.aria-controls]="'accordion-' + title()"
      >
        <h3 class="font-semibold text-secondary group-hover:text-primary transition-colors">{{ title() }}</h3>
        <svg
          class="w-5 h-5 text-text-muted transition-transform duration-300"
          [class.rotate-180]="isOpen()"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      <div
        class="overflow-hidden transition-all duration-300"
        [style.max-height]="isOpen() ? '2000px' : '0px'"
        [style.opacity]="isOpen() ? '1' : '0'"
        [id]="'accordion-' + title()"
      >
        <div class="pb-4 px-1 text-sm text-text-muted leading-relaxed whitespace-pre-line">
          <ng-content />
        </div>
      </div>
    </div>
  `,
})
export class AccordionComponent {
  readonly title = input.required<string>();
  readonly defaultOpen = input(false);
  readonly isOpen = signal(false);

  constructor() {
    // Will be set after input is resolved in ngOnInit equivalent
  }

  ngOnInit(): void {
    this.isOpen.set(this.defaultOpen());
  }

  toggle(): void {
    this.isOpen.update((v) => !v);
  }
}

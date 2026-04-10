import {
  Component,
  ChangeDetectionStrategy,
  input,
  signal,
  ElementRef,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-carousel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './carousel.component.html',
  styles: [`
    :host { display: block; }
  `],
})
export class CarouselComponent {
  readonly title = input('');
  readonly showMoreLink = input(false);

  readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  readonly atStart = signal(true);
  readonly atEnd = signal(false);

  private scrollAmount = 300;

  scrollLeft(): void {
    const container = this.scrollContainer()?.nativeElement;
    if (container) {
      container.scrollBy({ left: -this.scrollAmount, behavior: 'smooth' });
    }
  }

  scrollRight(): void {
    const container = this.scrollContainer()?.nativeElement;
    if (container) {
      container.scrollBy({ left: this.scrollAmount, behavior: 'smooth' });
    }
  }

  onScroll(): void {
    const container = this.scrollContainer()?.nativeElement;
    if (container) {
      this.atStart.set(container.scrollLeft <= 0);
      this.atEnd.set(
        container.scrollLeft + container.clientWidth >= container.scrollWidth - 10
      );
    }
  }
}

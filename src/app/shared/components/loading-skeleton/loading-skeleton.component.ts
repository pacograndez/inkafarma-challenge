import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './loading-skeleton.component.html',
})
export class LoadingSkeletonComponent {
  readonly type = input<'card' | 'gallery' | 'text' | 'pdp-info'>('card');
}

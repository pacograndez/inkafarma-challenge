import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyPen',
  standalone: true,
})
export class CurrencyPenPipe implements PipeTransform {
  transform(value: number | null | undefined, showSymbol: boolean = true): string {
    if (value === null || value === undefined) return '';
    const formatted = value.toFixed(2);
    return showSymbol ? `S/ ${formatted}` : formatted;
  }
}

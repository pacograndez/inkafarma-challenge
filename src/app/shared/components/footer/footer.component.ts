import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly aboutLinks = ['Quiénes somos', 'Trabaja con nosotros', 'Nuestras tiendas', 'Blog', 'Proveedores'];
  readonly supportLinks = ['Centro de ayuda', 'Contáctanos', 'Seguimiento de pedido', 'Preguntas frecuentes', 'Cambios y devoluciones'];
  readonly policyLinks = ['Términos y condiciones', 'Política de privacidad', 'Política de cookies', 'Política de envíos', 'Política de datos'];
}

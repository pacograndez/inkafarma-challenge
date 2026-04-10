# Challenge Frontend - InkaFarma 🏥

Este proyecto es una solución para el challenge de frontend de InkaFarma, desarrollado con Angular 20 y las mejores prácticas de desarrollo moderno.

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js 18.x o superior
- npm 9.x o superior

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone <repositorio> challenge-inkafarma
cd challenge-inkafarma

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo (SPA)
npm start
```

El proyecto estará disponible en `http://localhost:4200`

### Para ejecutar con SSR (recomendado para SEO)

```bash
# Build + servidor SSR
npm run serve:ssr:inkafarma
```

El servidor SSR estará disponible en `http://localhost:4000`

### Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor de desarrollo (SPA) |
| `npm run start:ssr` | Inicia el servidor con SSR para producción |
| `npm run build` | Compila el proyecto (browser + server) |
| `npm run lint` | Ejecuta ESLint |
| `npm run format` | Formatea el código con Prettier |

## 📁 Estructura de la Solución

```
src/app/
├── core/
│   ├── models/           # Interfaces y tipos TypeScript
│   │   └── product.model.ts
│   └── services/         # Servicios singleton
│       ├── product.service.ts   # Gestión de productos (mock)
│       └── cart.service.ts      # Gestión del carrito (signals + localStorage)
├── data/
│   ├── mock-products.ts/     # Data Dummy que devolverá el servicio de productos
├── features/
│   ├── product-list/     # PLP - Listado de productos
│   ├── product-detail/  # PDP - Ficha de producto
├── shared/
│   └── components/
│       ├── accordion/        # accordion compartido
│       ├── breadcrumb/       # breadcrumb compartido
│       ├── carousel/         # carousel para mostrar productos relacionados compartido
│       ├── error-state/      # error de carga o global compartido
│       ├── footer/       	  # footer compartido
│       ├── header/       	  # Header compartido
│       ├── loading-skeleton/ # skeleton compartido
│       └── product-card/ # Tarjeta de producto reutilizable
│   └── pipes/
│       ├── currency-pen/     # pipe para formateo de precios compartido
├── app.config.ts         # Configuración de la aplicación
├── app.config.server.ts  # Configuración SSR
├── app.routes.ts         # Rutas con lazy loading
└── app.routes.server.ts  # Rutas SSR (renderMode)
```

## 🎯 Características Implementadas

### Funcionalidad
- ✅ Listado de productos (PLP) con grilla responsive
- ✅ Ficha de producto (PDP) con galería, selector de variantes
- ✅ Carrito de compras con persistencia en localStorage
- ✅ Estados de loading y error simulados
- ✅ Navegación con router de Angular

### Arquitectura
- ✅ Componentes standalone (Angular 20+)
- ✅ Signals para estado reactivo
- ✅ Arquitectura basada en features
- ✅ Lazy loading de rutas
- ✅ Inyección de dependencias moderna (inject())
- ✅ **SSR con Angular SSR** (Server-Side Rendering)
- ✅ **Hydration** para mejor performance
- ✅ **Prerendering** de rutas estáticas

### SEO y Performance
- ✅ **SSR (Server-Side Rendering)** - renderizado en servidor para SEO
- ✅ **Hydration** - activación de la app renderizada en servidor
- ✅ **Prerendering** de rutas estáticas (home, cart)
- ✅ HTML semántico con etiquetas ARIA
- ✅ Title dinámico por ruta
- ✅ Imágenes con lazy loading
- ✅ Route params como signal inputs
- ✅ Bundle splitting automático

### Estilos
- ✅ TailwindCSS 4
- ✅ Diseño responsive (mobile-first)

## 📝 Respuestas a las Preguntas

### 1. ¿Qué decisiones tomaste para mejorar la performance en esta página?

**Decisiones implementadas:**

- **Lazy Loading de rutas**: Las páginas de detalle se cargan bajo demanda, reduciendo el bundle inicial
- **Imágenes con lazy loading**: Uso de `loading="lazy"` en todas las imágenes excepto la principal
- **Signals en lugar de RxJS**: Angular Signals tiene overhead menor que observables para estado local
- **OnPush change detection**: Los componentes usan detección de cambios por defecto con Signals
- **Control flow sintaxis nueva (`@if`, `@for`)**: Más eficiente que `*ngIf`/`*ngFor`
- **Build con esbuild**: Angular 20 usa esbuild por defecto, más rápido que webpack

### 2. ¿Cómo estructurarías esta solución para soportar múltiples marcas con diferentes estilos?

**Arquitectura propuesta:**

```
src/
├── core/
│   ├── theme/              # Definición de temas por marca
│   │   ├── tokens.css       # Variables CSS (colores, spacing)
│   │   └── themes/          # inkafarma.json, mifarma.json, etc.
│   └── config/              # Configuración por entorno
├── features/
│   ├── [brand]/            # Router por marca
│   │   └── theme.guard.ts   # Carga el tema según subdomain/header
├── shared/
│   └── components/          # Componentes con theming via CSS vars
```

**Estrategia:**
- Usar **CSS custom properties** (`--color-primary`) que se redefinen por marca
- **Route guards** que detectan el subdomain (inkafarma.pe vs mifarma.pe) y cargan el tema correspondiente
- Componentes **theme-aware** que leen las variables CSS en lugar de colores hardcodeados
- **Build-time** o **runtime** injection del theme según estrategia de deployment

### 3. Si esta página presenta problemas de LCP en producción, ¿cómo lo abordarías?

**Diagnóstico y soluciones:**

1. **Identificar causa raíz:**
   - Usar Lighthouse, WebPageTest, o Chrome DevTools
   - Verificar si el LCP es la imagen hero o el texto del header

2. **Optimizaciones implementadas:**
   - `fetchpriority="high"` en imagen principal de PDP
   - Preload de la fuente del header

3. **Optimizaciones adicionales si persiste:**
   - **SSR con Angular Universal** (recomendado para ecommerce)
   - **Image optimization**: WebP/AVIF, srcset, sizes
   - **Critical CSS inline**: Extraer CSS crítico del above-the-fold
   - **Font display: swap**: Asegurar texto visible mientras carga la fuente
   - **CDN para estáticos**: Usar Vercel/CloudFront

4. **Para este challenge (SPA):**
   - Considerar **SSG** para páginas de producto si el catálogo no cambia frecuentemente
   - O implementar **Prerendering** de rutas populares

### 4. ¿Cómo evitarías que eventos de Analytics se disparen múltiples veces en una SPA?

**Estrategias:**

```typescript
// 1. Deduplicación por hash de evento
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly sentEvents = new Set<string>();

  trackEvent(event: AnalyticsEvent): void {
    const eventHash = this.hashEvent(event);
    
    if (this.sentEvents.has(eventHash)) {
      return; // Evento duplicado, no enviar
    }
    
    this.sentEvents.add(eventHash);
    this.gtag('event', event.name, event.params);
  }
}

// 2. Debounce para eventos de scroll/resize
@Injectable({ providedIn: 'root' })
export class ScrollTracker {
  private readonly scrollSubject = new Subject<number>();
  
  constructor() {
    this.scrollSubject
      .pipe(
        debounceTime(300), // Solo enviar cada 300ms
        distinctUntilChanged()
      )
      .subscribe(scrollY => this.trackScroll(scrollY));
  }
}

// 3. NavigationEnd filtrado
router.events.pipe(
  filter(e => e instanceof NavigationEnd),
  pairwise(), // [previous, current]
  filter(([prev, curr]) => prev.urlAfterRedirects !== curr.urlAfterRedirects)
).subscribe(() => this.trackPageView());
```

**Mejores prácticas:**
- Usar **gtag.js** con `send_to` para Measurement Protocol
- Implementar **consent management** antes de trackear
- Usar **server-side tracking** como fallback

### 5. ¿Qué consideraciones SEO tendrías en cuenta para esta página en un entorno real?

**Para ecommerce (estrategia integral):**

1. **Server-Side Rendering (SSR):**
   - Angular Universal / Angular SSR para indexación inmediata
   - мета tags dinámicas por producto (title, description, OG tags)

2. **Estructura semántica:**
   - `<h1>` para título del producto
   - `<h2>` para secciones (descripción, características)
   - `<article>` para producto
   - Schema.org markup (Product, Offer, AggregateReview)

3. **URLs amigables:**
   - `/producto/panadol-extra-500mg` en lugar de `/product/1`

4. **Metadatos dinámicos:**
   ```typescript
   // Meta service por producto
   this.meta.updateTag({ property: 'og:title', content: product.name });
   this.meta.updateTag({ property: 'og:description', content: product.description });
   this.meta.updateTag({ property: 'og:image', content: product.images[0] });
   ```

5. **Performance (Core Web Vitals):**
   - LCP < 2.5s (imagen optimizada, SSR)
   - FID < 100ms (code splitting)
   - CLS < 0.1 (dimensiones de imagen)

6. **XML Sitemap:**
   - Generar sitemap dinámicamente con todos los productos
   - Submit a Google Search Console

7. **Canonical URLs:**
   - Evitar contenido duplicado con canonical tags

## 🛠️ Optimizaciones de Performance Implementadas

| Optimización | Implementación |
|--------------|----------------|
| Code splitting | Lazy loading de rutas |
| Imágenes | `loading="lazy"` + dimensiones explícitas |
| Change detection | Signals (OnPush por defecto) |
| CSS | TailwindCSS (purging automático) |
| Bundle | esbuild (Angular 20) |
| Routing | Route params como signal inputs |

## 📈 Cómo la solución escala

**Para añadir nuevas features:**
- Crear carpeta en `features/` con su componente
- Añadir ruta en `app.routes.ts` con lazy loading
- El componente puede reutilizar servicios existentes

**Para añadir nuevos productos:**
- Solo modificar el mock en `ProductService`
- En producción, conectar a una API REST

**Para cambiar el diseño:**
- Los colores están en variables Tailwind en `styles.css`
- CSS custom properties permiten theming fácil

---

**Autor:** Challenge InkaFarma  
**Fecha:** 2026  
**Stack:** Angular 20 + TailwindCSS 4 + Signals
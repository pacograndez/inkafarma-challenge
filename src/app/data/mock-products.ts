import { Product } from '../core/models/product.model';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'SKU 123456',
    slug: 'pharamol-antigripal-500mg',
    name: 'Pharamol Antigripal 500 mg + 5 mg + 2 mg Tableta Recubierta',
    brand: 'Pharamol',
    category: 'Farmacia',
    subcategory: 'Gripe',
    shortDescription: '¿Qué es PHARAMOL ANTIGRIPAL 500mg+5mg+2mg Tableta Recubierta y para qué se utiliza?',
    description: `PHARAMOL ANTIGRIPAL es un medicamento que combina tres principios activos para el alivio sintomático del resfriado común y la gripe.

**Paracetamol (500 mg):** Analgésico y antipirético que ayuda a reducir la fiebre y aliviar el dolor de cabeza, dolor de garganta y dolores musculares asociados al resfriado.

**Fenilefrina clorhidrato (5 mg):** Descongestionante nasal que actúa reduciendo la inflamación de los vasos sanguíneos nasales, facilitando la respiración.

**Clorfenamina maleato (2 mg):** Antihistamínico que ayuda a reducir los síntomas alérgicos como estornudos, secreción nasal y lagrimeo.

Este medicamento está indicado para adultos y adolescentes mayores de 12 años. Se recomienda tomar 1 tableta cada 6-8 horas, sin exceder 4 tabletas al día.

Este producto es distribuido por Inretail Pharma S.A. (Exp. 30/03/2026).`,
    composition: `Cada tableta recubierta contiene:
- Paracetamol .......................... 500 mg
- Fenilefrina clorhidrato .............. 5 mg
- Clorfenamina maleato ................. 2 mg
- Excipientes c.s.p. .................. 1 tableta

Excipientes: almidón de maíz, povidona K-30, croscarmelosa sódica, estearato de magnesio, talco, dióxido de titanio, hipromelosa.`,
    contraindications: `No use este medicamento si:
- Es alérgico al paracetamol, fenilefrina, clorfenamina o a cualquiera de los componentes de la fórmula.
- Padece hipertensión arterial grave.
- Tiene enfermedad coronaria grave.
- Padece hipertiroidismo.
- Está tomando o ha tomado en las últimas 2 semanas inhibidores de la monoaminooxidasa (IMAO).
- Tiene insuficiencia hepática o renal grave.
- Padece glaucoma de ángulo cerrado.
- Tiene retención urinaria.
- Está en período de lactancia.

Consulte a su médico si los síntomas persisten por más de 5 días o la fiebre por más de 3 días.`,
    unitInfo: 'SOBRE 1 UN',
    images: [
      'images/product-3.png',
      'images/product-3.1.png',
      'images/product-3.2.png',
    ],
    variants: [
      {
        id: 'v1',
        name: 'Sobre',
        type: 'sobre',
        image: 'images/product-3.1.png',
        price: 2.50,
        selected: true,
      },
      {
        id: 'v2',
        name: 'Caja',
        type: 'caja',
        image: 'images/product-3.2.png',
        price: 25.90,
      },
    ],
    regularPrice: 3.50,
    promoPrice: 2.50,
    cardPrice: 1.90,
    cardBrands: ['OH!', 'Visa'],
    relatedProductIds: ['2', '5', '6', '7', '8'],
    tags: ['gripe', 'antigripal', 'resfriado'],
  },
  {
    id: '2',
    sku: 'SKU 234567',
    slug: 'panadol-antigripal',
    name: 'Panadol Antigripal NF Tableta',
    brand: 'Panadol',
    category: 'Farmacia',
    subcategory: 'Gripe',
    shortDescription: 'Alivio rápido de los síntomas de la gripe y resfriado común.',
    description: 'Panadol Antigripal NF es un medicamento que proporciona alivio rápido y efectivo de los síntomas del resfriado y la gripe como dolor de cabeza, fiebre, congestión nasal y dolor de garganta.',
    composition: 'Paracetamol 500 mg, Fenilefrina HCl 5 mg, Clorfenamina maleato 2 mg.',
    contraindications: 'No usar en caso de hipersensibilidad a los componentes. Consultar al médico en caso de embarazo.',
    unitInfo: 'SOBRE 1 UN',
    images: [
      'images/product-1.png',
      'images/product-1.png',
    ],
    variants: [
      { id: 'v1', name: 'Sobre', type: 'sobre', image: 'images/product-1.png', price: 1.80, selected: true },
      { id: 'v2', name: 'Caja x 48', type: 'caja', image: 'images/product-1.png', price: 38.50 },
    ],
    regularPrice: 2.80,
    promoPrice: 1.80,
    cardPrice: 1.50,
    cardBrands: ['OH!'],
    relatedProductIds: ['1', '3', '4'],
    tags: ['gripe', 'antigripal'],
  },
  {
    id: '3',
    sku: 'SKU 345678',
    slug: 'dolocordralan-extra-forte',
    name: 'Dolocordralan Extra Forte Tableta',
    brand: 'Dolocordralan',
    category: 'Farmacia',
    subcategory: 'Dolor',
    shortDescription: 'Triple acción contra el dolor fuerte: analgésico, antiinflamatorio y relajante muscular.',
    description: 'Dolocordralan Extra Forte combina ibuprofeno y paracetamol para un alivio potente del dolor de cabeza, dolor dental, dolor menstrual y dolor muscular.',
    composition: 'Ibuprofeno 400 mg, Paracetamol 500 mg.',
    contraindications: 'No usar en menores de 12 años. Contraindicado en úlcera gástrica activa.',
    unitInfo: 'CAJA 20 TAB',
    images: [
      'images/product-2.png',
      'images/product-2.png',
    ],
    variants: [
      { id: 'v1', name: 'Sobre x 2', type: 'sobre', image: 'images/product-2.png', price: 3.20, selected: true },
      { id: 'v2', name: 'Caja x 20', type: 'caja', image: 'images/product-2.png', price: 28.90 },
    ],
    regularPrice: 4.50,
    promoPrice: 3.20,
    cardPrice: 2.80,
    cardBrands: ['OH!', 'Visa'],
    relatedProductIds: ['1', '2', '4'],
    tags: ['dolor', 'analgesico'],
  },
  {
    id: '4',
    sku: 'SKU 456789',
    slug: 'vick-vaporub',
    name: 'Vick VapoRub Ungüento 50 g',
    brand: 'Vick',
    category: 'Farmacia',
    subcategory: 'Gripe',
    shortDescription: 'Alivio de la congestión nasal y la tos debido al resfriado.',
    description: 'Vick VapoRub es un ungüento con mentol, alcanfor y aceite de eucalipto que alivia la congestión nasal, la tos y los dolores musculares asociados al resfriado.',
    composition: 'Mentol 2.6%, Alcanfor 4.8%, Aceite de eucalipto 1.2%.',
    contraindications: 'No aplicar en fosas nasales. No usar en menores de 2 años.',
    unitInfo: 'TUBO 50 G',
    images: [
      'images/product-2.png',
      'images/product-2.png',
    ],
    variants: [
      { id: 'v1', name: '12 g', type: 'pequeño', image: 'images/product-2.png', price: 8.90, selected: true },
      { id: 'v2', name: '50 g', type: 'grande', image: 'images/product-2.png', price: 22.50 },
    ],
    regularPrice: 12.90,
    promoPrice: 8.90,
    cardPrice: 7.50,
    cardBrands: ['OH!'],
    relatedProductIds: ['1', '2', '3'],
    tags: ['gripe', 'congestión'],
  },
  {
    id: '5',
    sku: 'SKU 567890',
    slug: 'toallitas-huggies-limpieza',
    name: 'Toallitas Húmedas Huggies Limpieza Cotidiana - Bolsa 80 UN',
    brand: 'Huggies',
    category: 'Bienestar',
    subcategory: 'Bebé',
    shortDescription: 'Toallitas húmedas para la limpieza diaria del bebé. Hipoalergénicas.',
    description: 'Toallitas Húmedas Huggies de limpieza cotidiana, ideales para la higiene diaria del bebé. Con aloe vera y vitamina E. Hipoalergénicas y sin alcohol.',
    composition: 'Agua purificada, aloe vera, vitamina E, agentes limpiadores suaves.',
    contraindications: 'En caso de irritación, suspender el uso y consultar al médico.',
    unitInfo: 'BOLSA 80 UN',
    images: [
      'images/product-2.png',
      'images/product-2.png',
    ],
    variants: [
      { id: 'v1', name: 'Bolsa 80 UN', type: 'bolsa', image: 'images/product-2.png', price: 16.90, selected: true },
      { id: 'v2', name: 'Pack x 3', type: 'pack', image: 'images/product-2.png', price: 42.90 },
    ],
    regularPrice: 19.90,
    promoPrice: 16.90,
    cardPrice: 14.90,
    cardBrands: ['OH!', 'Visa'],
    relatedProductIds: ['6', '7', '8'],
    tags: ['bebé', 'toallitas', 'higiene'],
  },
  {
    id: '6',
    sku: 'SKU 678901',
    slug: 'bismutol-suspension',
    name: 'Bismutol Suspensión 150 mL',
    brand: 'Bismutol',
    category: 'Farmacia',
    subcategory: 'Digestivo',
    shortDescription: 'Alivio rápido de la acidez estomacal, indigestión y malestar estomacal.',
    description: 'Bismutol Suspensión proporciona alivio rápido y efectivo de la acidez, agruras, indigestión, náuseas y diarrea. Su fórmula forma una capa protectora en el estómago.',
    composition: 'Subsalicilato de bismuto 262 mg/15 mL.',
    contraindications: 'No usar en menores de 12 años. No usar si es alérgico a la aspirina.',
    unitInfo: 'FRASCO 150 ML',
    images: [
      'images/product-2.png',
      'images/product-2.png',
    ],
    variants: [
      { id: 'v1', name: '150 mL', type: 'pequeño', image: 'images/product-2.png', price: 15.90, selected: true },
      { id: 'v2', name: '300 mL', type: 'grande', image: 'images/product-2.png', price: 27.50 },
    ],
    regularPrice: 18.90,
    promoPrice: 15.90,
    cardPrice: 13.90,
    cardBrands: ['OH!'],
    relatedProductIds: ['7', '8', '1'],
    tags: ['digestivo', 'estomacal'],
  },
  {
    id: '7',
    sku: 'SKU 789012',
    slug: 'sal-de-andrews',
    name: 'Sal de Andrews Efervescente Sobre 5 g',
    brand: 'Andrews',
    category: 'Farmacia',
    subcategory: 'Digestivo',
    shortDescription: 'Antiácido efervescente para alivio rápido de la acidez y la indigestión.',
    description: 'Sal de Andrews es un antiácido efervescente que proporciona alivio rápido de la acidez estomacal, indigestión y malestar estomacal. Su efecto efervescente proporciona alivio refrescante.',
    composition: 'Bicarbonato de sodio, ácido cítrico, sulfato de magnesio.',
    contraindications: 'No usar en personas con dieta restringida en sodio. Consultar al médico en caso de insuficiencia renal.',
    unitInfo: 'SOBRE 5 G',
    images: [
      'images/product-2.png',
      'images/product-2.png',
    ],
    variants: [
      { id: 'v1', name: 'Sobre 5 g', type: 'sobre', image: 'images/product-2.png', price: 1.50, selected: true },
      { id: 'v2', name: 'Caja x 24', type: 'caja', image: 'images/product-2.png', price: 29.90 },
    ],
    regularPrice: 2.20,
    promoPrice: 1.50,
    cardPrice: 1.20,
    cardBrands: ['OH!', 'Visa'],
    relatedProductIds: ['6', '8', '1'],
    tags: ['digestivo', 'antiácido'],
  },
  {
    id: '8',
    sku: 'SKU 890123',
    slug: 'electrolight-rehidratante',
    name: 'Electrolight Suero de Rehidratación Oral 800 mL Sabor Fresa',
    brand: 'Electrolight',
    category: 'Farmacia',
    subcategory: 'Hidratación',
    shortDescription: 'Solución de rehidratación oral para prevenir y tratar la deshidratación.',
    description: 'Electrolight es una solución de rehidratación oral formulada para prevenir y tratar la deshidratación causada por diarrea, vómitos, ejercicio intenso o exposición al calor. Sabor fresa.',
    composition: 'Cloruro de sodio, cloruro de potasio, citrato de sodio dihidratado, glucosa anhidra.',
    contraindications: 'En caso de deshidratación severa, acudir al médico. No usar como bebida deportiva de rutina.',
    unitInfo: 'BOTELLA 800 ML',
    images: [
      'images/product-2.png',
      'images/product-2.png',
    ],
    variants: [
      { id: 'v1', name: '400 mL', type: 'pequeño', image: 'images/product-2.png', price: 6.90, selected: true },
      { id: 'v2', name: '800 mL', type: 'grande', image: 'images/product-2.png', price: 11.90 },
    ],
    regularPrice: 8.90,
    promoPrice: 6.90,
    cardPrice: 5.90,
    cardBrands: ['OH!'],
    relatedProductIds: ['5', '6', '7'],
    tags: ['rehidratación', 'electrolitos'],
  },
];

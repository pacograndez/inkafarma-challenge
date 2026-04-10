export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  shortDescription: string;
  description: string;
  composition: string;
  contraindications: string;
  unitInfo: string;
  images: string[];
  variants: Variant[];
  regularPrice: number;
  promoPrice: number | null;
  cardPrice: number | null;
  cardBrands: string[];
  relatedProductIds: string[];
  tags: string[];
}

export interface Variant {
  id: string;
  name: string;
  type: string;
  image: string;
  price: number;
  selected?: boolean;
}

export interface CartItem {
  product: Product;
  variant: Variant;
  quantity: number;
}

export interface Breadcrumb {
  label: string;
  url: string;
}

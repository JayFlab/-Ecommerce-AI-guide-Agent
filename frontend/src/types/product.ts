export interface ProductCardData {
  product_id: string;
  name: string;
  image_url?: string | null;
  price?: number | string | null;
  tags: string[];
  highlights: string[];
  reason: string;
  detail_url?: string | null;
}


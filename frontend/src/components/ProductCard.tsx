import type { ProductCardData } from "../types/product";

interface ProductCardProps {
  product: ProductCardData;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image">
        {product.image_url ? <img src={product.image_url} alt={product.name} /> : <span>No image</span>}
      </div>
      <div className="product-body">
        <div className="product-header">
          <h3>{product.name}</h3>
          {product.price ? <strong>{product.price}</strong> : null}
        </div>
        <p>{product.reason}</p>
        <div className="tag-row">
          {product.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}


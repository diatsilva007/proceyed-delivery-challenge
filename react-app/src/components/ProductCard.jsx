import { Plus } from 'lucide-react'

function ProductCard({ product, onAdd, formatCurrency, disabled }) {
  return (
    <article
      className={`product-card${product.available ? '' : ' product-card-unavailable'}`}
    >
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
        />
        <span className="product-category">{product.category}</span>
        {!product.available && (
          <span className="unavailable-label">Indisponível hoje</span>
        )}
      </div>
      <div className="product-content">
        <div className="product-title-row">
          <h4>{product.name}</h4>
          <strong className="product-price">
            {formatCurrency(product.price)}
          </strong>
        </div>
        <p>{product.description}</p>
        <button
          className="add-button"
          type="button"
          disabled={!product.available || disabled}
          onClick={() => onAdd(product)}
        >
          <Plus size={16} aria-hidden="true" />
          {product.available ? 'Adicionar' : 'Indisponível'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard

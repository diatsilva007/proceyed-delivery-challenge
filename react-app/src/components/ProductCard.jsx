import { useState } from 'react'
import { Plus } from 'lucide-react'

function ProductCard({ product, quantity, onAdd, onOpenDetails, formatCurrency, disabled }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article
      className={`product-card${product.available ? '' : ' product-card-unavailable'}`}
    >
      <div className="product-image-wrap">
        {imageFailed ? (
          <div className="product-image-fallback">Imagem indisponível</div>
        ) : (
          <img
            className="product-image"
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        )}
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
        <div className="product-actions">
          <button
            className="add-button"
            type="button"
            aria-label={`${product.available ? 'Adicionar' : 'Indisponível'} ${product.name}`}
            disabled={!product.available || disabled}
            onClick={() => onAdd(product)}
          >
            <Plus size={16} aria-hidden="true" />
            {product.available ? 'Adicionar' : 'Indisponível'}
          </button>
          <button
            className="text-button product-details-button"
            type="button"
            aria-label={`Ver detalhes de ${product.name}`}
            onClick={(event) => onOpenDetails(product, event.currentTarget)}
          >
            Detalhes
          </button>
        </div>
        {quantity > 0 && (
          <span className="product-cart-quantity">No pedido: {quantity}</span>
        )}
      </div>
    </article>
  )
}

export default ProductCard

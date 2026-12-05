import { useEffect, useRef, useState } from 'react'
import { Minus, Plus, X } from 'lucide-react'

function ProductDetails({ product, formatCurrency, onAdd, onClose, disabled }) {
  const dialogRef = useRef(null)
  const headingRef = useRef(null)
  const [quantity, setQuantity] = useState(1)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    headingRef.current?.focus()
  }, [])

  function close() {
    onClose()
  }

  return (
    <dialog
      className="product-dialog"
      ref={dialogRef}
      aria-labelledby="product-details-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          close()
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="product-dialog-content">
        <button
          className="product-dialog-close"
          type="button"
          aria-label="Fechar detalhes do produto"
          onClick={close}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="product-dialog-image">
          {imageFailed ? (
            <div className="product-image-fallback">Imagem indisponível</div>
          ) : (
            <img
              className="product-image"
              src={product.image}
              alt={product.imageAlt}
              onError={() => setImageFailed(true)}
            />
          )}
        </div>

        <div className="product-dialog-copy">
          <span className="section-kicker">{product.category}</span>
          <h2 id="product-details-title" ref={headingRef} tabIndex={-1}>
            {product.name}
          </h2>
          <p>{product.description}</p>
          <strong className="product-dialog-price">
            {formatCurrency(product.price)}
          </strong>
          {!product.available && (
            <p className="field-error">Este produto está indisponível hoje.</p>
          )}

          <div className="product-dialog-actions">
            <div className="detail-quantity">
              <span id="detail-quantity-label">Quantidade</span>
              <div
                className="quantity-control"
                role="group"
                aria-labelledby="detail-quantity-label"
              >
                <button
                  type="button"
                  aria-label="Diminuir quantidade"
                  disabled={quantity === 1 || !product.available || disabled}
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  aria-label="Aumentar quantidade"
                  disabled={!product.available || disabled}
                  onClick={() => setQuantity((current) => current + 1)}
                >
                  <Plus size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              className="checkout-button detail-add-button"
              type="button"
              disabled={!product.available || disabled}
              onClick={() => {
                onAdd(product, quantity)
                onClose()
              }}
            >
              {product.available
                ? `Adicionar ${quantity} · ${formatCurrency(product.price * quantity)}`
                : 'Indisponível'}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export default ProductDetails

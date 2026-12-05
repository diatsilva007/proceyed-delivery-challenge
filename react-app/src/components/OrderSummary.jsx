import {
  ArrowRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react'

function OrderSummary({
  items,
  itemCount,
  total,
  onIncrease,
  onDecrease,
  onRemove,
  formatCurrency,
  onCheckout,
  submitting,
  announcement,
  headingRef,
  checkoutButtonRef,
}) {
  return (
    <aside className="order-card" id="pedido" aria-labelledby="order-title">
      <div className="order-heading">
        <div>
          <span className="section-kicker">só falta escolher</span>
          <h3 id="order-title" ref={headingRef} tabIndex={-1}>Seu pedido</h3>
        </div>
        <span className="order-count">{itemCount}</span>
      </div>

      <p className="cart-feedback" role="status">{announcement}</p>

      {items.length > 0 ? (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li className="cart-item" key={item.id}>
                <div className="cart-item-copy">
                  <strong>{item.name}</strong>
                  <span>{formatCurrency(item.price)}</span>
                  <div
                    className="quantity-control"
                    role="group"
                    aria-label={`Quantidade de ${item.name}`}
                  >
                    <button
                      type="button"
                      aria-label={`Diminuir ${item.name}`}
                      disabled={submitting}
                      onClick={(event) => {
                        if (item.quantity === 1 && document.activeElement === event.currentTarget) {
                          headingRef.current?.focus()
                        }
                        onDecrease(item)
                      }}
                    >
                      <Minus size={13} aria-hidden="true" />
                    </button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Aumentar ${item.name}`}
                      disabled={submitting}
                      onClick={() => onIncrease(item)}
                    >
                      <Plus size={13} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="cart-item-end">
                  <strong>
                    {formatCurrency(item.price * item.quantity)}
                  </strong>
                  <button
                    className="remove-item"
                    type="button"
                    aria-label={`Remover ${item.name} do pedido`}
                    disabled={submitting}
                    onClick={(event) => {
                      if (document.activeElement === event.currentTarget) {
                        headingRef.current?.focus()
                      }
                      onRemove(item)
                    }}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="order-total">
            <span>Total dos itens</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
          <button
            className="checkout-button"
            type="button"
            ref={checkoutButtonRef}
            onClick={onCheckout}
            disabled={submitting}
          >
            Continuar pedido
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <p className="demo-note">
            Pedido simulado, sem pagamento ou entrega real.
          </p>
        </>
      ) : (
        <div className="empty-cart">
          <span className="empty-cart-icon" aria-hidden="true">
            <ShoppingBag size={22} />
          </span>
          <strong>Seu pedido está vazio</strong>
          <p>Adicione algo gostoso para começar.</p>
          <a href="#cardapio">
            Explorar cardápio <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      )}

      <div className="delivery-note">
        <MapPin size={16} aria-hidden="true" />
        <span>Endereço e entrega serão definidos na finalização.</span>
      </div>
    </aside>
  )
}

export default OrderSummary

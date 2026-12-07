import { useEffect, useRef } from 'react'

function OrderConfirmation({ order, formatCurrency, onClose, isNew }) {
  const headingRef = useRef(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return (
    <section
      className="checkout-section confirmation-section"
      aria-labelledby="confirmation-title"
    >
      <h2 id="confirmation-title" ref={headingRef} tabIndex={-1}>
        {isNew ? 'Pedido simulado confirmado' : 'Detalhes do pedido simulado'}
      </h2>
      <p className="checkout-intro">
        Nenhum pedido real foi enviado. O comprovante está salvo neste navegador.
      </p>
      <div className="checkout-review receipt">
        <h3>Comprovante de demonstração</h3>
        <p><strong>Número:</strong> {order.number}</p>
        <p><strong>Data e hora:</strong> {new Date(order.createdAt).toLocaleString('pt-BR')}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Cliente:</strong> {order.customer.name}</p>
        <p><strong>Telefone:</strong> {order.customer.phone}</p>
        <p><strong>E-mail:</strong> {order.customer.email}</p>
        <p><strong>Endereço:</strong> {order.customer.address}</p>
        <ul>
          {order.items.map((item) => (
            <li key={item.id}>
              <span>{item.quantity} × {item.name} ({formatCurrency(item.price)} cada)</span>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
            </li>
          ))}
        </ul>
        <div className="order-total">
          <span>Total</span>
          <strong>{formatCurrency(order.total)}</strong>
        </div>
      </div>
      <div className="receipt-actions print-hidden">
        <button
          className="add-button"
          type="button"
          onClick={() => window.print()}
        >
          Imprimir comprovante
        </button>
        <button className="text-button" type="button" onClick={onClose}>
          Voltar ao cardápio
        </button>
      </div>
    </section>
  )
}

export default OrderConfirmation

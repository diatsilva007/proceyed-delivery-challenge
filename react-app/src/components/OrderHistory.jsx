function OrderHistory({ orders, error, formatCurrency, onOpen }) {
  return (
    <section className="checkout-section" id="historico" aria-labelledby="history-title">
      <h2 id="history-title">Histórico de pedidos</h2>
      <p className="checkout-intro">
        Pedidos simulados neste navegador. Os dados ficam armazenados localmente
        e podem ser acessados por outras pessoas que usem este dispositivo.
      </p>
      {error ? (
        <p className="field-error" role="alert">{error}</p>
      ) : orders.length === 0 ? (
        <p className="checkout-intro">Você ainda não fez pedidos simulados.</p>
      ) : (
        <ul className="history-list">
          {orders.map((order) => (
            <li className="history-item" key={order.number}>
              <div>
                <strong>Pedido {order.number}</strong>
                <p>{new Date(order.createdAt).toLocaleString('pt-BR')}</p>
                <p>{order.status} · {formatCurrency(order.total)}</p>
              </div>
              <button
                className="add-button history-button"
                type="button"
                aria-label={`Ver comprovante do pedido ${order.number}`}
                onClick={(event) => onOpen(order, event.currentTarget)}
              >
                Ver comprovante
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default OrderHistory

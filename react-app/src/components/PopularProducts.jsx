function PopularProducts({ products, onOpenDetails, onAdd, disabled }) {
  if (products.length === 0) return null

  return (
    <section className="popular-products" aria-labelledby="popular-products-title">
      <div className="popular-heading">
        <span className="section-kicker">preferidos neste navegador</span>
        <h3 id="popular-products-title">Mais pedidos</h3>
        <p>A classificação usa somente o histórico local de demonstração.</p>
      </div>
      <ul>
        {products.map(({ product, quantity }, index) => (
          <li key={product.id}>
            <span className="popular-rank" aria-hidden="true">{index + 1}</span>
            <button
              className="popular-product-name"
              type="button"
              onClick={(event) => onOpenDetails(product, event.currentTarget)}
            >
              {product.name}
            </button>
            <span>{quantity} {quantity === 1 ? 'unidade' : 'unidades'}</span>
            <button
              className="add-button"
              type="button"
              disabled={!product.available || disabled}
              aria-label={`Adicionar ${product.name} aos mais pedidos`}
              onClick={() => onAdd(product)}
            >
              Adicionar
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PopularProducts

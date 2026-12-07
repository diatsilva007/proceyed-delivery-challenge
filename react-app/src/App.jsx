import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Clock3,
  Search,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react'
import OrderSummary from './components/OrderSummary.jsx'
import ProductCard from './components/ProductCard.jsx'
import ProductDetails from './components/ProductDetails.jsx'
import Checkout from './components/Checkout.jsx'
import OrderConfirmation from './components/OrderConfirmation.jsx'
import OrderHistory from './components/OrderHistory.jsx'
import PopularProducts from './components/PopularProducts.jsx'
import {
  createMockOrder,
  listMockOrders,
  ORDERS_STORAGE_KEY,
  summarizePopularProducts,
} from './services/orderService.js'
import { createMockCustomer } from './services/customerService.js'
import { listMockProducts } from './services/productService.js'
import { listFavoriteIds, saveFavoriteIds, FAVORITES_STORAGE_KEY } from './services/favoriteService.js'
import './App.css'

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

function readHistory() {
  try {
    return { orders: listMockOrders(), error: '' }
  } catch (error) {
    console.error('Falha ao carregar o histórico simulado:', error)
    return { orders: [], error: error.message }
  }
}

function readFavorites() {
  try {
    return { ids: listFavoriteIds(), error: '' }
  } catch (error) {
    console.error('Falha ao carregar favoritos:', error)
    return { ids: [], error: error.message }
  }
}

function App() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [products, setProducts] = useState([])
  const [productsLoading, setProductsLoading] = useState(true)
  const [productsError, setProductsError] = useState('')
  const [productsRequest, setProductsRequest] = useState(0)
  const [cart, setCart] = useState({})
  const [announcement, setAnnouncement] = useState('')
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [checkoutError, setCheckoutError] = useState('')
  const [confirmedOrder, setConfirmedOrder] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isNewOrder, setIsNewOrder] = useState(false)
  const [history, setHistory] = useState(readHistory)
  const [favorites, setFavorites] = useState(readFavorites)
  const submittingRef = useRef(false)
  const orderHeadingRef = useRef(null)
  const checkoutButtonRef = useRef(null)
  const receiptTriggerRef = useRef(null)
  const productTriggerRef = useRef(null)

  useEffect(() => {
    function handleStorageChange(event) {
      if (event.key === ORDERS_STORAGE_KEY || event.key === null) {
        setHistory(readHistory())
      }
      if (event.key === FAVORITES_STORAGE_KEY || event.key === null) {
        setFavorites(readFavorites())
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  useEffect(() => {
    let active = true

    async function loadProducts() {
      setProductsLoading(true)
      setProductsError('')
      try {
        const loadedProducts = await listMockProducts()
        if (active) setProducts(loadedProducts)
      } catch (error) {
        console.error('Falha ao carregar os produtos simulados:', error)
        if (active) {
          setProductsError('Não foi possível carregar o cardápio. Tente novamente.')
        }
      } finally {
        if (active) setProductsLoading(false)
      }
    }

    loadProducts()
    return () => {
      active = false
    }
  }, [productsRequest])

  const categories = useMemo(
    () => [
      'Todos',
      'Favoritos',
      ...new Set(products.map((product) => product.category)),
    ],
    [products],
  )

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase('pt-BR')

    return products.filter((product) => {
      const matchesSearch = product.name
        .toLocaleLowerCase('pt-BR')
        .includes(normalizedSearch)
      const matchesCategory =
        selectedCategory === 'Todos' ||
        (selectedCategory === 'Favoritos' && favorites.ids.includes(product.id)) ||
        product.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [favorites.ids, products, search, selectedCategory])

  const popularProducts = useMemo(() => {
    return summarizePopularProducts(history.orders, products)
  }, [history.orders, products])

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({ ...product, quantity: cart[product.id] })),
    [cart, products],
  )

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  function addToCart(product, quantity = 1) {
    setCart((currentCart) => ({
      ...currentCart,
      [product.id]: (currentCart[product.id] ?? 0) + quantity,
    }))
    setAnnouncement(`${product.name} adicionado. No pedido: ${(cart[product.id] ?? 0) + quantity}.`)
  }

  function decreaseQuantity(product) {
    setCart((currentCart) => {
      const nextCart = { ...currentCart }
      const nextQuantity = (nextCart[product.id] ?? 0) - 1

      if (nextQuantity <= 0) {
        delete nextCart[product.id]
      } else {
        nextCart[product.id] = nextQuantity
      }

      return nextCart
    })
    setAnnouncement(`Quantidade de ${product.name} atualizada: ${Math.max((cart[product.id] ?? 0) - 1, 0)}.`)
  }

  function removeFromCart(product) {
    setCart((currentCart) => {
      const nextCart = { ...currentCart }
      delete nextCart[product.id]
      return nextCart
    })
    setAnnouncement(`${product.name} removido do seu pedido.`)
  }

  function toggleFavorite(product) {
    const isFavorite = favorites.ids.includes(product.id)
    const ids = isFavorite
      ? favorites.ids.filter((id) => id !== product.id)
      : [...favorites.ids, product.id]

    setFavorites({ ids, error: '' })
    try {
      saveFavoriteIds(ids)
      setAnnouncement(
        `${product.name} ${isFavorite ? 'removido dos' : 'adicionado aos'} favoritos.`,
      )
    } catch (error) {
      console.error('Falha ao salvar favoritos:', error)
      setFavorites({ ids, error: error.message })
      setAnnouncement(`${product.name} atualizado nesta página, mas não foi possível salvar o favorito.`)
    }
  }

  function clearFilters() {
    setSearch('')
    setSelectedCategory('Todos')
  }

  async function submitOrder(customer) {
    if (submittingRef.current) return

    submittingRef.current = true
    setSubmitting(true)
    setCheckoutError('')
    try {
      const savedCustomer = await createMockCustomer(customer)
      const { order, orders } = await createMockOrder(savedCustomer, cartItems)
      setHistory({ orders, error: '' })
      setIsNewOrder(true)
      setConfirmedOrder(order)
      setCart({})
      setCheckoutOpen(false)
      setAnnouncement('Pedido simulado confirmado.')
    } catch (error) {
      console.error('Falha ao confirmar o pedido simulado:', error)
      setCheckoutError('Não foi possível confirmar o pedido. Revise o carrinho e o armazenamento do navegador e tente novamente.')
      setHistory(readHistory())
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Início">
            <span className="brand-mark" aria-hidden="true">
              <UtensilsCrossed size={21} strokeWidth={2.2} />
            </span>
            <span className="brand-copy">
              <strong>Saborê</strong>
              <span>Demonstração de delivery</span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Navegação principal">
            <a className="nav-link nav-link-active" href="#cardapio">
              Cardápio
            </a>
            <a className="nav-link" href="#pedido">
              Seu pedido
            </a>
          </nav>

          <a className="header-history-link" href="#historico">Histórico</a>
          <a
            className="header-cart-link"
            href="#pedido"
            aria-label={`${cartCount} ${cartCount === 1 ? 'item' : 'itens'} no seu pedido`}
          >
            <ShoppingBag size={18} aria-hidden="true" />
            <span>Meu pedido</span>
            <span
              className="cart-count"
              aria-label={`${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
            >
              {cartCount}
            </span>
          </a>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
                demonstração da experiência de delivery
            </span>
            <h1>
              Seu próximo
              <br />
              <span>pedido favorito.</span>
            </h1>
            <p>
              Explore o cardápio, filtre as opções e monte um pedido de
              demonstração.
            </p>
            <a className="hero-cta" href="#cardapio">
              Ver cardápio <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-note" aria-label="Informações de demonstração">
            <span className="hero-note-icon" aria-hidden="true">
              <Clock3 size={19} />
            </span>
            <span>
              <strong>Conteúdo demonstrativo</strong>
              <small>Produtos, valores e status fictícios</small>
            </span>
          </div>
          <span className="hero-decoration hero-decoration-one" aria-hidden="true" />
          <span className="hero-decoration hero-decoration-two" aria-hidden="true" />
        </section>

        <section className="menu-section" id="cardapio">
          <div className="section-heading">
            <div>
              <span className="section-kicker">feito para hoje</span>
              <h2>O que vai ser?</h2>
            </div>
            <p>Escolhas gostosas para deixar seu dia melhor.</p>
          </div>

          <div className="menu-toolbar">
            <div
              className="category-list"
              role="group"
              aria-label="Categorias do cardápio"
            >
              {categories.map((category) => (
                <button
                  className={`category-chip${selectedCategory === category ? ' category-chip-active' : ''}`}
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  aria-label={
                    category === 'Favoritos'
                      ? `Favoritos, ${favorites.ids.length} ${favorites.ids.length === 1 ? 'item' : 'itens'}`
                      : undefined
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  <span>{category}</span>
                  {category === 'Favoritos' && (
                    <span className="favorite-count" aria-hidden="true">
                      {favorites.ids.length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <label className="search-field">
              <Search size={18} aria-hidden="true" />
              <span className="visually-hidden">Buscar no cardápio</span>
              <input
                type="search"
                placeholder="Buscar um prato..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
          </div>

          <div className="content-layout">
            <div className="product-area">
              <PopularProducts
                products={popularProducts}
                disabled={submitting}
                onAdd={addToCart}
                onOpenDetails={(product, trigger) => {
                  productTriggerRef.current = trigger
                  setSelectedProduct(product)
                }}
              />
              <div className="results-heading">
                <h3>
                  {selectedCategory === 'Todos'
                    ? 'Nossos favoritos'
                    : selectedCategory}
                </h3>
                <span>
                  {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'opção' : 'opções'}
                </span>
              </div>

              {productsLoading ? (
                <div className="service-state" role="status">
                  <span className="service-state-spinner" aria-hidden="true" />
                  <p>Carregando o cardápio...</p>
                </div>
              ) : productsError ? (
                <div className="service-state service-state-error" role="alert">
                  <h3>Cardápio indisponível</h3>
                  <p>{productsError}</p>
                  <button
                    className="text-button"
                    type="button"
                    onClick={() => setProductsRequest((request) => request + 1)}
                  >
                    Tentar novamente
                  </button>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      quantity={cart[product.id] ?? 0}
                      favorite={favorites.ids.includes(product.id)}
                      onToggleFavorite={toggleFavorite}
                      onAdd={addToCart}
                      onOpenDetails={(product, trigger) => {
                        productTriggerRef.current = trigger
                        setSelectedProduct(product)
                      }}
                      formatCurrency={currency.format}
                      disabled={submitting}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-search">
                  <span className="empty-search-icon" aria-hidden="true">
                    <Search size={22} />
                  </span>
                  <h3>Nenhum prato encontrado</h3>
                  <p>
                    {selectedCategory === 'Favoritos'
                      ? 'Adicione produtos aos favoritos para vê-los aqui.'
                      : 'Tente buscar por outro nome ou escolha uma categoria diferente.'}
                  </p>
                  <button
                    className="text-button"
                    type="button"
                    onClick={clearFilters}
                  >
                    Limpar busca e filtros
                  </button>
                </div>
              )}
            </div>

            <OrderSummary
              items={cartItems}
              itemCount={cartCount}
              total={cartTotal}
              onIncrease={addToCart}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
              formatCurrency={currency.format}
              onCheckout={() => {
                setConfirmedOrder(null)
                setCheckoutError('')
                setCheckoutOpen(true)
              }}
              submitting={submitting}
              announcement={announcement}
              headingRef={orderHeadingRef}
              checkoutButtonRef={checkoutButtonRef}
            />
          </div>
        </section>

        {selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            formatCurrency={currency.format}
            disabled={submitting}
            onAdd={addToCart}
            onClose={() => {
              setSelectedProduct(null)
              requestAnimationFrame(() => productTriggerRef.current?.focus())
            }}
          />
        )}
        {checkoutOpen && (
          <Checkout
            items={cartItems}
            total={cartTotal}
            formatCurrency={currency.format}
            submitting={submitting}
            error={checkoutError}
            onSubmit={submitOrder}
            onCancel={() => {
              setCheckoutOpen(false)
              const target = checkoutButtonRef.current ?? orderHeadingRef.current
              target?.focus()
            }}
          />
        )}
        {confirmedOrder && (
          <OrderConfirmation
            key={confirmedOrder.number}
            order={confirmedOrder}
            formatCurrency={currency.format}
            isNew={isNewOrder}
            onClose={() => {
              setConfirmedOrder(null)
              const target = isNewOrder ? orderHeadingRef.current : receiptTriggerRef.current
              target?.focus()
            }}
          />
        )}
        <OrderHistory
          orders={history.orders}
          error={history.error}
          formatCurrency={currency.format}
          onOpen={(order, trigger) => {
            setIsNewOrder(false)
            receiptTriggerRef.current = trigger
            setConfirmedOrder(order)
          }}
        />
        {favorites.error && (
          <p className="preference-error" role="alert">{favorites.error}</p>
        )}
      </main>

      <footer className="site-footer">
        <span>Saborê — uma experiência de cardápio em desenvolvimento.</span>
        <span>Dados e imagens de demonstração.</span>
      </footer>

    </div>
  )
}

export default App

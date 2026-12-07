;(() => {
  const search = document.querySelector('#search')
  const categories = document.querySelector('#categories')
  const productsContainer = document.querySelector('#products')
  const dataError = document.querySelector('#data-error')
  const resultsCount = document.querySelector('#results-count')
  const emptyResults = document.querySelector('#empty-results')
  const clearFilters = document.querySelector('#clear-filters')
  const cartItems = document.querySelector('#cart-items')
  const emptyCart = document.querySelector('#empty-cart')
  const cartCount = document.querySelector('#cart-count')
  const cartTotal = document.querySelector('#cart-total')
  const cartFeedback = document.querySelector('#cart-feedback')
  const cartTitle = document.querySelector('#cart-title')
  const CART_STORAGE_KEY = 'proceyed-menu-cart'

  const products = window.menuProducts
  const validProducts =
    Array.isArray(products) &&
    products.every((product) =>
      product &&
      ['id', 'name', 'description', 'category', 'image', 'imageAlt'].every(
        (field) => typeof product[field] === 'string' && product[field].trim(),
      ) &&
      Number.isSafeInteger(product.priceCents) &&
      product.priceCents >= 0 &&
      typeof product.available === 'boolean',
    ) &&
    new Set(products.map((product) => product.id)).size === products.length

  if (!validProducts || products.length === 0) {
    dataError.textContent = 'O cardápio está indisponível no momento. Tente novamente mais tarde.'
    dataError.hidden = false
    search.disabled = true
    console.error('Não foi possível carregar os dados do cardápio.')
    return
  }

  const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
  function readSavedCart() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      if (saved === null) return new Map()

      const entries = JSON.parse(saved)
      const valid = Array.isArray(entries) && entries.every(([id, quantity]) => {
        const product = products.find((entry) => entry.id === id)
        return product?.available && Number.isInteger(quantity) && quantity > 0
      })
      if (!valid) throw new Error('Conteúdo inválido')

      return new Map(entries)
    } catch (error) {
      console.error('Não foi possível restaurar o carrinho salvo:', error)
      cartFeedback.textContent = 'O carrinho salvo não pôde ser restaurado. Um carrinho vazio foi iniciado.'
      return new Map()
    }
  }

  function saveCart() {
    try {
      if (cart.size === 0) {
        localStorage.removeItem(CART_STORAGE_KEY)
      } else {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([...cart]))
      }
      return true
    } catch (error) {
      console.error('Não foi possível salvar o carrinho:', error)
      cartFeedback.textContent = 'Seu pedido continua nesta página, mas não pôde ser salvo neste navegador.'
      return false
    }
  }

  const cart = readSavedCart()
  let selectedCategory = 'Todos'

  function element(tag, className, text) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text !== undefined) node.textContent = text
    return node
  }

  function formatPrice(cents) {
    return currency.format(cents / 100)
  }

  function renderCategories() {
    const names = ['Todos', ...new Set(products.map((product) => product.category))]
    for (const name of names) {
      const button = element('button', 'category-button', name)
      button.type = 'button'
      button.setAttribute('aria-pressed', String(name === selectedCategory))
      button.addEventListener('click', () => {
        selectedCategory = name
        updateCategorySelection()
        renderProducts()
      })
      categories.append(button)
    }
  }

  function updateCategorySelection() {
    for (const button of categories.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.textContent === selectedCategory))
    }
  }

  function createProductCard(product) {
    const article = element('article', 'product-card')
    const imageWrap = element('div', 'product-image-wrap')
    const image = element('img', 'product-image')
    image.src = product.image
    image.alt = product.imageAlt
    image.loading = 'lazy'
    image.decoding = 'async'
    const imageError = element('span', 'image-error', 'Imagem indisponível')
    imageError.hidden = true
    image.addEventListener('error', () => {
      image.hidden = true
      imageError.hidden = false
    })
    imageWrap.append(image, imageError, element('span', 'product-category', product.category))
    if (!product.available) {
      imageWrap.append(element('span', 'unavailable-label', 'Indisponível'))
    }

    const content = element('div', 'product-content')
    const titleRow = element('div', 'product-title-row')
    titleRow.append(
      element('h3', '', product.name),
      element('strong', 'product-price', formatPrice(product.priceCents)),
    )
    const addButton = element('button', 'secondary-button', product.available ? 'Adicionar' : 'Indisponível')
    addButton.type = 'button'
    addButton.disabled = !product.available
    addButton.setAttribute('aria-label', product.available ? `Adicionar ${product.name} ao pedido` : `${product.name} indisponível`)
    addButton.addEventListener('click', () => {
      cart.set(product.id, (cart.get(product.id) || 0) + 1)
      renderCart()
      if (saveCart()) {
        cartFeedback.textContent = `${product.name}: ${cart.get(product.id)} no pedido.`
      }
    })
    content.append(titleRow, element('p', '', product.description), addButton)
    article.append(imageWrap, content)
    return article
  }

  function renderProducts() {
    const query = search.value.trim().toLocaleLowerCase('pt-BR')
    const filtered = products.filter((product) =>
      product.name.toLocaleLowerCase('pt-BR').includes(query) &&
      (selectedCategory === 'Todos' || product.category === selectedCategory),
    )

    productsContainer.replaceChildren(...filtered.map(createProductCard))
    emptyResults.hidden = filtered.length !== 0
    resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'opção' : 'opções'}`
  }

  function cartButton(text, label, action, product) {
    const button = element('button', 'quantity-button', text)
    button.type = 'button'
    button.dataset.action = action
    button.dataset.id = product.id
    button.setAttribute('aria-label', `${label} ${product.name}`)
    return button
  }

  function renderCart() {
    let count = 0
    let totalCents = 0
    const entries = products.filter((product) => cart.has(product.id))
    const rows = entries.map((product) => {
      const quantity = cart.get(product.id)
      count += quantity
      totalCents += product.priceCents * quantity

      const row = element('li', 'cart-item')
      const details = element('div', 'cart-item-details')
      details.append(
        element('strong', '', product.name),
        element('span', 'cart-item-price', `${formatPrice(product.priceCents)} cada`),
      )
      const controls = element('div', 'quantity-controls')
      controls.setAttribute('role', 'group')
      controls.setAttribute('aria-label', `Quantidade de ${product.name}`)
      controls.append(
        cartButton('−', 'Diminuir', 'decrease', product),
        element('span', 'quantity', String(quantity)),
        cartButton('+', 'Aumentar', 'increase', product),
      )
      details.append(controls)

      const right = element('div', 'cart-item-end')
      const removeButton = cartButton('Remover', 'Remover', 'remove', product)
      removeButton.className = 'remove-button'
      right.append(element('strong', '', formatPrice(product.priceCents * quantity)), removeButton)
      row.append(details, right)
      return row
    })

    cartItems.replaceChildren(...rows)
    emptyCart.hidden = entries.length > 0
    cartCount.textContent = String(count)
    cartCount.setAttribute('aria-label', `${count} ${count === 1 ? 'item' : 'itens'}`)
    cartTotal.textContent = formatPrice(totalCents)
  }

  cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]')
    if (!button) return
    const product = products.find((entry) => entry.id === button.dataset.id)
    if (!product || !cart.has(product.id)) return

    const action = button.dataset.action
    const quantity = cart.get(product.id)
    if (action === 'remove' || (action === 'decrease' && quantity === 1)) {
      cart.delete(product.id)
      cartFeedback.textContent = `${product.name} removido do pedido.`
    } else {
      const nextQuantity = action === 'increase' ? quantity + 1 : quantity - 1
      cart.set(product.id, nextQuantity)
      cartFeedback.textContent = `${product.name}: ${nextQuantity} no pedido.`
    }

    renderCart()
    saveCart()
    const replacement = [...cartItems.querySelectorAll('button[data-action]')].find(
      (entry) => entry.dataset.id === product.id && entry.dataset.action === action,
    )
    if (replacement) {
      replacement.focus()
    } else {
      cartTitle.focus()
    }
  })

  search.addEventListener('input', renderProducts)
  clearFilters.addEventListener('click', () => {
    search.value = ''
    selectedCategory = 'Todos'
    updateCategorySelection()
    renderProducts()
    search.focus()
  })
  cartTitle.tabIndex = -1
  renderCategories()
  renderProducts()
  renderCart()
})()

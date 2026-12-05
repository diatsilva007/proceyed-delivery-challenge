import { products } from '../data/products.js'

export async function createMockOrder(customer, cartItems) {
  await new Promise((resolve) => setTimeout(resolve, 400))

  if (cartItems.length === 0) {
    throw new Error('Seu carrinho está vazio. Adicione um produto para continuar.')
  }

  const items = cartItems.map(({ id, quantity }) => {
    const product = products.find((entry) => entry.id === id)

    if (!product || !product.available || !Number.isInteger(quantity) || quantity < 1) {
      throw new Error('Um produto está indisponível ou possui quantidade inválida. Revise seu carrinho.')
    }

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
    }
  })

  return {
    number: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'Confirmado (simulação)',
    customer: { ...customer },
    items,
    total: items.reduce(
      (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
      0,
    ) / 100,
  }
}

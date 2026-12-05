import { products } from '../data/products.js'

export const ORDERS_STORAGE_KEY = 'proceyed-demo-orders'

function isValidOrder(order) {
  return (
    order &&
    typeof order.number === 'string' &&
    typeof order.createdAt === 'string' &&
    Number.isFinite(Date.parse(order.createdAt)) &&
    typeof order.status === 'string' &&
    order.customer &&
    ['name', 'phone', 'email', 'address'].every(
      (field) => typeof order.customer[field] === 'string',
    ) &&
    Array.isArray(order.items) &&
    order.items.length > 0 &&
    order.items.every(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        Number.isFinite(item.price) &&
        item.price >= 0 &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    ) &&
    Number.isFinite(order.total) &&
    order.total >= 0
  )
}

export function listMockOrders(storage) {
  let saved
  try {
    saved = (storage ?? globalThis.localStorage).getItem(ORDERS_STORAGE_KEY)
  } catch (error) {
    throw new Error('Não foi possível acessar o histórico neste navegador.', { cause: error })
  }

  if (saved === null) return []

  let orders
  try {
    orders = JSON.parse(saved)
  } catch (error) {
    throw new Error('O histórico salvo está inválido e não foi alterado.', { cause: error })
  }

  if (!Array.isArray(orders) || !orders.every(isValidOrder)) {
    throw new Error('O histórico salvo está inválido e não foi alterado.')
  }

  return orders
}

export async function createMockOrder(customer, cartItems, storage) {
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

  const order = {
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

  const orders = [order, ...listMockOrders(storage)]
  try {
    const target = storage ?? globalThis.localStorage
    target.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  } catch (error) {
    throw new Error('Não foi possível salvar o pedido neste navegador.', { cause: error })
  }

  return { order, orders }
}

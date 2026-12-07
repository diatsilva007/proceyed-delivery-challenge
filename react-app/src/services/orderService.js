import { getMockProduct } from './productService.js'
import { mockDelay } from './mockDelay.js'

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
  await mockDelay(250)

  if (cartItems.length === 0) {
    throw new Error('Seu carrinho está vazio. Adicione um produto para continuar.')
  }

  const items = await Promise.all(cartItems.map(async ({ id, quantity }) => {
    let product
    try {
      product = await getMockProduct(id)
    } catch {
      throw new Error('Um produto do carrinho não foi encontrado. Revise seu pedido.')
    }

    if (!product || !product.available || !Number.isInteger(quantity) || quantity < 1) {
      throw new Error('Um produto está indisponível ou possui quantidade inválida. Revise seu carrinho.')
    }

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
    }
  }))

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

export async function getMockOrder(id, storage) {
  await mockDelay(50)
  const order = listMockOrders(storage).find((entry) => entry.number === id)

  if (!order) {
    throw new Error('Pedido não encontrado no serviço simulado.')
  }

  return structuredClone(order)
}

export function summarizePopularProducts(orders, products, limit = 3) {
  const totals = new Map()
  for (const order of orders) {
    for (const item of order.items) {
      totals.set(item.id, (totals.get(item.id) ?? 0) + item.quantity)
    }
  }

  return [...totals]
    .sort(([, left], [, right]) => right - left)
    .map(([id, quantity]) => ({
      product: products.find((entry) => entry.id === id),
      quantity,
    }))
    .filter(({ product }) => product?.available)
    .slice(0, limit)
}

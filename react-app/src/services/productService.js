import { products } from '../data/products.js'
import { mockDelay } from './mockDelay.js'

function copyProduct(product) {
  return { ...product }
}

export async function listMockProducts() {
  await mockDelay()
  return products.map(copyProduct)
}

export async function getMockProduct(id) {
  await mockDelay(50)
  const product = products.find((entry) => entry.id === id)

  if (!product) {
    throw new Error('Produto não encontrado no serviço simulado.')
  }

  return copyProduct(product)
}

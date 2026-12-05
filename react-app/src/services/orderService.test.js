import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createMockOrder } from './orderService.js'

const customer = {
  name: 'Pessoa Exemplo',
  phone: '11999999999',
  email: 'exemplo@example.com',
  address: 'Rua Exemplo, 100',
}

test('confirma pedido com os dados e preços registrados no momento da compra', async () => {
  const order = await createMockOrder(customer, [
    { id: 'classico-da-casa', quantity: 2 },
    { id: 'brownie-da-casa', quantity: 1 },
  ])

  assert.equal(order.total, 81.8)
  assert.equal(order.items[0].price, 32.9)
  assert.equal(order.items[0].quantity, 2)
  assert.deepEqual(order.customer, customer)
  assert.notEqual(order.customer, customer)
})

test('rejeita carrinho vazio, produto indisponível e quantidade inválida', async () => {
  await assert.rejects(createMockOrder(customer, []), /vazio/)
  await assert.rejects(
    createMockOrder(customer, [{ id: 'limonada-natural', quantity: 1 }]),
    /produto/,
  )
  await assert.rejects(
    createMockOrder(customer, [{ id: 'classico-da-casa', quantity: 0 }]),
    /quantidade/,
  )
})

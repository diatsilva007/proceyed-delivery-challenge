import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createMockOrder, listMockOrders, ORDERS_STORAGE_KEY } from './orderService.js'

const customer = {
  name: 'Pessoa Exemplo',
  phone: '11999999999',
  email: 'exemplo@example.com',
  address: 'Rua Exemplo, 100',
}

function createStorage() {
  const data = new Map()
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  }
}

test('confirma pedido com os dados e preços registrados no momento da compra', async () => {
  const storage = createStorage()
  const { order } = await createMockOrder(customer, [
    { id: 'classico-da-casa', quantity: 2 },
    { id: 'brownie-da-casa', quantity: 1 },
  ], storage)

  assert.equal(order.total, 81.8)
  assert.equal(order.items[0].price, 32.9)
  assert.equal(order.items[0].quantity, 2)
  assert.deepEqual(order.customer, customer)
  assert.notEqual(order.customer, customer)
  assert.deepEqual(listMockOrders(storage), [order])
  const { order: secondOrder } = await createMockOrder(
    customer,
    [{ id: 'brownie-da-casa', quantity: 1 }],
    storage,
  )
  assert.deepEqual(listMockOrders(storage), [secondOrder, order])
})

test('rejeita carrinho vazio, produto indisponível e quantidade inválida', async () => {
  const storage = createStorage()
  await assert.rejects(createMockOrder(customer, [], storage), /vazio/)
  await assert.rejects(
    createMockOrder(customer, [{ id: 'limonada-natural', quantity: 1 }], storage),
    /produto/,
  )
  await assert.rejects(
    createMockOrder(customer, [{ id: 'classico-da-casa', quantity: 0 }], storage),
    /quantidade/,
  )
  assert.deepEqual(listMockOrders(storage), [])
})

test('não sobrescreve histórico inválido nem confirma quando a gravação falha', async () => {
  const storage = createStorage()
  storage.setItem(ORDERS_STORAGE_KEY, '{inválido')
  await assert.rejects(
    createMockOrder(customer, [{ id: 'classico-da-casa', quantity: 1 }], storage),
    /histórico salvo está inválido/,
  )
  assert.equal(storage.getItem(ORDERS_STORAGE_KEY), '{inválido')

  const blockedStorage = {
    getItem: () => null,
    setItem: () => { throw new Error('quota') },
  }
  await assert.rejects(
    createMockOrder(customer, [{ id: 'classico-da-casa', quantity: 1 }], blockedStorage),
    /Não foi possível salvar/,
  )
})

test('informa falha de leitura e rejeita dados com estrutura inválida', () => {
  assert.throws(
    () => listMockOrders({ getItem: () => { throw new Error('bloqueado') } }),
    /Não foi possível acessar/,
  )
  const storage = createStorage()
  storage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([{ number: '1' }]))
  assert.throws(() => listMockOrders(storage), /histórico salvo está inválido/)
})

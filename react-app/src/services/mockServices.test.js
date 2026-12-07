import assert from 'node:assert/strict'
import { test } from 'node:test'
import { API_ENDPOINTS, resourceEndpoint } from './apiEndpoints.js'
import {
  createMockCustomer,
  getMockCustomer,
  listMockCustomers,
  updateMockCustomer,
} from './customerService.js'
import { getMockProduct, listMockProducts } from './productService.js'
import {
  createMockOrder,
  getMockOrder,
  summarizePopularProducts,
} from './orderService.js'

test('expõe os caminhos do contrato de API descritos no desafio', () => {
  assert.equal(API_ENDPOINTS.clients, '/api/clientes')
  assert.equal(resourceEndpoint('clients', 'cliente/1'), '/api/clientes/cliente%2F1')
  assert.equal(API_ENDPOINTS.products, '/api/produtos')
  assert.equal(API_ENDPOINTS.orders, '/api/pedidos')
})

test('lista, consulta e copia produtos no serviço mock', async () => {
  const products = await listMockProducts()
  assert.equal(products.length, 6)

  const product = await getMockProduct('classico-da-casa')
  assert.equal(product.name, 'Clássico da casa')
  product.name = 'Alterado'

  assert.equal((await getMockProduct('classico-da-casa')).name, 'Clássico da casa')
  await assert.rejects(getMockProduct('inexistente'), /não encontrado/)
})

test('simula criação, consulta, atualização e listagem de cliente', async () => {
  const created = await createMockCustomer({
    name: 'Pessoa Fictícia',
    phone: '11999999999',
    email: 'pessoa@example.com',
    address: 'Rua de Teste, 1',
  })

  assert.ok(created.id)
  assert.equal((await getMockCustomer(created.id)).name, 'Pessoa Fictícia')

  const updated = await updateMockCustomer(created.id, {
    ...created,
    address: 'Rua de Teste, 2',
  })
  assert.equal(updated.address, 'Rua de Teste, 2')
  assert.equal(
    (await listMockCustomers()).find((customer) => customer.id === created.id).address,
    'Rua de Teste, 2',
  )
})

test('consulta um pedido criado pelo serviço mock', async () => {
  const storage = {
    data: null,
    getItem() {
      return this.data
    },
    setItem(_key, value) {
      this.data = value
    },
  }
  const { order } = await createMockOrder(
    {
      name: 'Pessoa Fictícia',
      phone: '11999999999',
      email: 'pessoa@example.com',
      address: 'Rua de Teste, 1',
    },
    [{ id: 'classico-da-casa', quantity: 1 }],
    storage,
  )

  assert.deepEqual(await getMockOrder(order.number, storage), order)
  await assert.rejects(getMockOrder('inexistente', storage), /não encontrado/)
})

test('resume os produtos mais pedidos pelo histórico local', async () => {
  const products = await listMockProducts()
  const popular = summarizePopularProducts([
    {
      items: [
        { id: 'classico-da-casa', quantity: 1 },
        { id: 'pizza-da-horta', quantity: 2 },
      ],
    },
    {
      items: [{ id: 'classico-da-casa', quantity: 3 }],
    },
  ], products)

  assert.deepEqual(
    popular.map(({ product, quantity }) => [product.id, quantity]),
    [
      ['classico-da-casa', 4],
      ['pizza-da-horta', 2],
    ],
  )
})

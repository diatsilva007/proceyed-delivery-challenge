import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  FAVORITES_STORAGE_KEY,
  listFavoriteIds,
  saveFavoriteIds,
} from './favoriteService.js'

function createStorage() {
  const data = new Map()
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  }
}

test('salva e restaura favoritos sem duplicatas', () => {
  const storage = createStorage()
  saveFavoriteIds(['classico-da-casa', 'pizza-da-horta', 'classico-da-casa'], storage)

  assert.deepEqual(listFavoriteIds(storage), [
    'classico-da-casa',
    'pizza-da-horta',
  ])
})

test('preserva favoritos inválidos e informa falhas de acesso', () => {
  const storage = createStorage()
  storage.setItem(FAVORITES_STORAGE_KEY, '{"id":"invalido"}')

  assert.throws(() => listFavoriteIds(storage), /inválidos/)
  assert.equal(storage.getItem(FAVORITES_STORAGE_KEY), '{"id":"invalido"}')
  assert.throws(
    () => listFavoriteIds({ getItem: () => { throw new Error('bloqueado') } }),
    /Não foi possível acessar/,
  )
})

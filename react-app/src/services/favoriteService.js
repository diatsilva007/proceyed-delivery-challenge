export const FAVORITES_STORAGE_KEY = 'proceyed-demo-favorites'

export function listFavoriteIds(storage) {
  let saved
  try {
    saved = (storage ?? globalThis.localStorage).getItem(FAVORITES_STORAGE_KEY)
  } catch (error) {
    throw new Error('Não foi possível acessar os favoritos neste navegador.', {
      cause: error,
    })
  }

  if (saved === null) return []

  let ids
  try {
    ids = JSON.parse(saved)
  } catch (error) {
    throw new Error('Os favoritos salvos estão inválidos e não foram alterados.', {
      cause: error,
    })
  }

  if (!Array.isArray(ids) || !ids.every((id) => typeof id === 'string')) {
    throw new Error('Os favoritos salvos estão inválidos e não foram alterados.')
  }

  return [...new Set(ids)]
}

export function saveFavoriteIds(ids, storage) {
  try {
    const target = storage ?? globalThis.localStorage
    target.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...new Set(ids)]))
  } catch (error) {
    throw new Error('Não foi possível salvar os favoritos neste navegador.', {
      cause: error,
    })
  }
}

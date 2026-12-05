export const API_ENDPOINTS = {
  clients: '/api/clientes',
  products: '/api/produtos',
  orders: '/api/pedidos',
}

export function resourceEndpoint(resource, id) {
  const base = API_ENDPOINTS[resource]
  if (!base) throw new Error(`Recurso de API desconhecido: ${resource}`)
  return id ? `${base}/${encodeURIComponent(id)}` : base
}

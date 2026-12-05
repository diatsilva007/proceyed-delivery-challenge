import { mockDelay } from './mockDelay.js'

const customers = new Map()

function validateCustomer(customer) {
  const requiredFields = ['name', 'phone', 'email', 'address']
  if (
    !customer ||
    requiredFields.some(
      (field) => typeof customer[field] !== 'string' || !customer[field].trim(),
    )
  ) {
    throw new Error('Os dados do cliente estão incompletos.')
  }
}

export async function createMockCustomer(customer) {
  await mockDelay()
  validateCustomer(customer)

  const savedCustomer = {
    id: crypto.randomUUID(),
    ...customer,
  }
  customers.set(savedCustomer.id, savedCustomer)
  return { ...savedCustomer }
}

export async function updateMockCustomer(id, customer) {
  await mockDelay()
  validateCustomer(customer)

  if (!customers.has(id)) {
    throw new Error('Cliente não encontrado no serviço simulado.')
  }

  const updatedCustomer = { ...customer, id }
  customers.set(id, updatedCustomer)
  return { ...updatedCustomer }
}

export async function getMockCustomer(id) {
  await mockDelay(50)
  const customer = customers.get(id)

  if (!customer) {
    throw new Error('Cliente não encontrado no serviço simulado.')
  }

  return { ...customer }
}

export async function listMockCustomers() {
  await mockDelay(50)
  return [...customers.values()].map((customer) => ({ ...customer }))
}

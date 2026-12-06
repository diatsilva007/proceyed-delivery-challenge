import { useEffect, useRef, useState } from 'react'

const fields = [
  { name: 'name', label: 'Nome', autoComplete: 'name' },
  { name: 'phone', label: 'Telefone', type: 'tel', autoComplete: 'tel' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'address', label: 'Endereço de entrega', autoComplete: 'street-address' },
]

function validate(values) {
  const errors = {}
  for (const field of fields) {
    if (!values[field.name].trim()) {
      errors[field.name] = `Informe ${field.label.toLocaleLowerCase('pt-BR')}.`
    }
  }

  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (values.phone.trim() && !/^[\d\s()+-]+$/.test(values.phone.trim())) {
    errors.phone = 'Informe um telefone válido.'
  } else if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Informe um telefone com DDD.'
  }

  return errors
}

function Checkout({ items, total, formatCurrency, submitting, error, onSubmit, onCancel }) {
  const headingRef = useRef(null)
  const [values, setValues] = useState({ name: '', phone: '', email: '', address: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = fields.find((field) => nextErrors[field.name])
      const form = event.currentTarget
      requestAnimationFrame(() => {
        form.querySelector(`#checkout-${firstInvalidField.name}`)?.focus()
      })
      return
    }

    onSubmit(Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, value.trim()]),
    ))
  }

  return (
    <section className="checkout-section" aria-labelledby="checkout-title">
      <h2 id="checkout-title" ref={headingRef} tabIndex={-1}>Finalizar pedido</h2>
      <p className="checkout-intro">
        Esta é uma simulação. Use somente dados fictícios: o pedido ficará salvo
        neste navegador, sem pagamento ou entrega real.
      </p>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h3>Seus dados</h3>
          {fields.map((field) => (
            <div className="checkout-field" key={field.name}>
              <label htmlFor={`checkout-${field.name}`}>{field.label}</label>
              <input
                id={`checkout-${field.name}`}
                type={field.type || 'text'}
                autoComplete={field.autoComplete}
                value={values[field.name]}
                required
                disabled={submitting}
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={errors[field.name] ? `error-${field.name}` : undefined}
                onChange={(event) => {
                  setValues({ ...values, [field.name]: event.target.value })
                  if (errors[field.name]) {
                    setErrors({ ...errors, [field.name]: '' })
                  }
                }}
              />
              {errors[field.name] && (
                <span className="field-error" id={`error-${field.name}`}>
                  {errors[field.name]}
                </span>
              )}
            </div>
          ))}
          {Object.values(errors).some(Boolean) && (
            <p className="field-error" role="alert">Revise os campos indicados.</p>
          )}
          {error && <p className="field-error" role="alert">{error}</p>}
          <button className="checkout-button" type="submit" disabled={submitting || items.length === 0}>
            {submitting ? 'Confirmando pedido...' : 'Confirmar pedido simulado'}
          </button>
          {items.length === 0 && (
            <p className="field-error" role="status">Seu carrinho está vazio. Adicione um produto para continuar.</p>
          )}
          <button className="text-button" type="button" onClick={onCancel} disabled={submitting}>
            Voltar ao cardápio
          </button>
        </form>

        <div className="checkout-review">
          <h3>Revise seu pedido</h3>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <span>{item.quantity} × {item.name} ({formatCurrency(item.price)} cada)</span>
                <strong>{formatCurrency(item.price * item.quantity)}</strong>
              </li>
            ))}
          </ul>
          <div className="order-total">
            <span>Total dos itens</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Checkout

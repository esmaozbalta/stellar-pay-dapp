import { useState, type FormEvent } from 'react'
import { isValidAmount, isValidStellarAddress } from '../lib/utils'

interface SendPaymentFormProps {
  disabled: boolean
  isSending: boolean
  onSubmit: (destination: string, amount: string) => void
}

export default function SendPaymentForm({
  disabled,
  isSending,
  onSubmit,
}: SendPaymentFormProps) {
  const [destination, setDestination] = useState('')
  const [amount, setAmount] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setValidationError(null)

    const trimmedDestination = destination.trim()
    const trimmedAmount = amount.trim()

    if (!isValidStellarAddress(trimmedDestination)) {
      setValidationError('Enter a valid Stellar public key (starts with G, 56 characters).')
      return
    }

    if (!isValidAmount(trimmedAmount)) {
      setValidationError('Enter a valid amount greater than zero.')
      return
    }

    onSubmit(trimmedDestination, trimmedAmount)
  }

  return (
    <section className="panel">
      <h2 className="panel__label">Send Payment</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field-label">Recipient Address</span>
          <input
            className="input"
            type="text"
            placeholder="G…"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            disabled={disabled || isSending}
            spellCheck={false}
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span className="field-label">Amount (XLM)</span>
          <input
            className="input"
            type="text"
            inputMode="decimal"
            placeholder="0.00"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            disabled={disabled || isSending}
            autoComplete="off"
          />
        </label>

        {validationError ? <p className="form__error">{validationError}</p> : null}

        <button
          type="submit"
          className="button button--primary button--full"
          disabled={disabled || isSending}
        >
          {isSending ? 'Awaiting Signature…' : 'Send Payment'}
        </button>
      </form>
    </section>
  )
}

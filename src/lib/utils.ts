export function truncateAddress(address: string): string {
  if (address.length <= 12) return address
  return `${address.slice(0, 6)}…${address.slice(-6)}`
}

export function isValidStellarAddress(address: string): boolean {
  return /^G[A-Z2-7]{55}$/.test(address)
}

export function isValidAmount(amount: string): boolean {
  const value = Number(amount)
  return amount.trim() !== '' && Number.isFinite(value) && value > 0
}

export function parseHorizonError(error: unknown): string {
  if (!(error instanceof Error)) {
    return 'An unexpected error occurred.'
  }

  const response = (error as Error & { response?: { data?: Record<string, unknown> } })
    .response?.data

  if (!response) {
    return error.message
  }

  const parts: string[] = []

  if (typeof response.title === 'string') parts.push(response.title)
  if (typeof response.detail === 'string') parts.push(response.detail)

  const extras = response.extras as { result_codes?: unknown } | undefined
  if (extras?.result_codes) {
    parts.push(`Result codes: ${JSON.stringify(extras.result_codes)}`)
  }

  return parts.length > 0 ? parts.join(' — ') : error.message
}

export function getTransactionExplorerUrl(hash: string): string {
  return `https://stellar.expert/explorer/testnet/tx/${hash}`
}

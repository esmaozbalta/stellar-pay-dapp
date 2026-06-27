interface BalanceDisplayProps {
  balance: string | null
  isLoading: boolean
  onRefresh: () => void
}

export default function BalanceDisplay({
  balance,
  isLoading,
  onRefresh,
}: BalanceDisplayProps) {
  return (
    <section className="panel">
      <div className="panel__header">
        <h2 className="panel__label">Balance</h2>
        <button
          type="button"
          className="button button--ghost"
          onClick={onRefresh}
          disabled={isLoading}
        >
          Refresh
        </button>
      </div>

      <div className="balance">
        <span className="balance__amount">{balance ?? '—'}</span>
        <span className="balance__unit">XLM</span>
      </div>
    </section>
  )
}

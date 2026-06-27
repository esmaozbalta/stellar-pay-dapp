import { getTransactionExplorerUrl } from '../lib/utils'

interface TransactionResultProps {
  hash: string | null
  success: boolean
  error: string | null
  onDismiss: () => void
}

export default function TransactionResult({
  hash,
  success,
  error,
  onDismiss,
}: TransactionResultProps) {
  return (
    <section className={`panel result ${success ? 'result--success' : 'result--error'}`}>
      <div className="panel__header">
        <h2 className="panel__label">{success ? 'Success' : 'Transaction Failed'}</h2>
        <button type="button" className="button button--ghost" onClick={onDismiss}>
          Dismiss
        </button>
      </div>

      {success && hash ? (
        <div className="result__body">
          <p className="result__message">Payment submitted to Stellar Testnet.</p>
          <div className="result__hash">
            <span className="field-label">Transaction Hash</span>
            <code className="hash">{hash}</code>
          </div>
          <a
            className="link"
            href={getTransactionExplorerUrl(hash)}
            target="_blank"
            rel="noreferrer"
          >
            View on Stellar Expert
          </a>
        </div>
      ) : (
        <p className="result__message">{error ?? 'Something went wrong.'}</p>
      )}
    </section>
  )
}

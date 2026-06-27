import { truncateAddress } from '../lib/utils'

interface WalletPanelProps {
  address: string | null
  isConnected: boolean
  isLoading: boolean
  onConnect: () => void
  onDisconnect: () => void
}

export default function WalletPanel({
  address,
  isConnected,
  isLoading,
  onConnect,
  onDisconnect,
}: WalletPanelProps) {
  return (
    <section className="panel">
      <div className="panel__header">
        <h2 className="panel__label">Wallet</h2>
        {isConnected ? (
          <button type="button" className="button button--ghost" onClick={onDisconnect}>
            Disconnect
          </button>
        ) : (
          <button
            type="button"
            className="button button--primary"
            onClick={onConnect}
            disabled={isLoading}
          >
            {isLoading ? 'Connecting…' : 'Connect Wallet'}
          </button>
        )}
      </div>

      {isConnected && address ? (
        <div className="wallet-info">
          <span className="field-label">Public Key</span>
          <p className="wallet-info__address" title={address}>
            {truncateAddress(address)}
          </p>
        </div>
      ) : (
        <p className="panel__hint">
          Connect Freighter to view your balance and send testnet payments.
        </p>
      )}
    </section>
  )
}

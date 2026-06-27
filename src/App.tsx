import { useState } from 'react'
import BalanceDisplay from './components/BalanceDisplay'
import Header from './components/Header'
import SendPaymentForm from './components/SendPaymentForm'
import TransactionResult from './components/TransactionResult'
import WalletPanel from './components/WalletPanel'
import { useWallet } from './hooks/useWallet'
import { sendPayment } from './lib/stellar'
import { parseHorizonError } from './lib/utils'

interface TransactionStatus {
  hash: string | null
  success: boolean
  error: string | null
}

function App() {
  const wallet = useWallet()
  const [txStatus, setTxStatus] = useState<TransactionStatus | null>(null)
  const [isSending, setIsSending] = useState(false)

  const handleSendPayment = async (destination: string, amount: string) => {
    if (!wallet.address) return

    setIsSending(true)
    setTxStatus(null)

    try {
      const hash = await sendPayment(
        wallet.address,
        destination,
        amount,
        wallet.signTransaction,
      )

      setTxStatus({ hash, success: true, error: null })
      await wallet.refreshBalance()
    } catch (err) {
      setTxStatus({
        hash: null,
        success: false,
        error: parseHorizonError(err),
      })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="app">
      <div className="app__frame">
        <Header isConnected={wallet.isConnected} />

        {wallet.error ? (
          <div className="alert" role="alert">
            {wallet.error}
          </div>
        ) : null}

        <main className="app__main">
          <WalletPanel
            address={wallet.address}
            isConnected={wallet.isConnected}
            isLoading={wallet.isLoading}
            onConnect={wallet.connect}
            onDisconnect={wallet.disconnect}
          />

          {wallet.isConnected ? (
            <>
              <BalanceDisplay
                balance={wallet.balance}
                isLoading={wallet.isLoading}
                onRefresh={wallet.refresh}
              />

              <SendPaymentForm
                disabled={!wallet.isConnected}
                isSending={isSending}
                onSubmit={handleSendPayment}
              />

              {txStatus ? (
                <TransactionResult
                  hash={txStatus.hash}
                  success={txStatus.success}
                  error={txStatus.error}
                  onDismiss={() => setTxStatus(null)}
                />
              ) : null}
            </>
          ) : null}
        </main>

        <footer className="footer">
          <span>Stellar Testnet</span>
          <span className="footer__divider" aria-hidden="true" />
          <span>Freighter Wallet</span>
        </footer>
      </div>
    </div>
  )
}

export default App

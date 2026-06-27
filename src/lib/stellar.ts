import {
  Asset,
  Horizon,
  Networks,
  Operation,
  TransactionBuilder,
} from '@stellar/stellar-sdk'

const HORIZON_URL = 'https://horizon-testnet.stellar.org'

const server = new Horizon.Server(HORIZON_URL)

export async function getBalance(address: string): Promise<string> {
  const account = await server.loadAccount(address)
  const xlm = account.balances.find((b) => b.asset_type === 'native')
  return xlm?.balance ?? '0'
}

export async function sendPayment(
  sourceAddress: string,
  destination: string,
  amount: string,
  signTransaction: (xdr: string) => Promise<string>,
): Promise<string> {
  const account = await server.loadAccount(sourceAddress)
  const fee = await server.fetchBaseFee()

  const transaction = new TransactionBuilder(account, {
    fee: fee.toString(),
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(
      Operation.payment({
        destination,
        asset: Asset.native(),
        amount,
      }),
    )
    .setTimeout(30)
    .build()

  const signedXdr = await signTransaction(transaction.toXDR())
  const signedTx = TransactionBuilder.fromXDR(signedXdr, Networks.TESTNET)
  const result = await server.submitTransaction(signedTx)

  return result.hash
}

export { HORIZON_URL, Networks }

import { useCallback, useEffect, useState } from 'react'
import {
  getAddress,
  isConnected as freighterIsInstalled,
  requestAccess,
  signTransaction as freighterSignTransaction,
} from '@stellar/freighter-api'
import { getBalance, Networks } from '../lib/stellar'

interface WalletState {
  address: string | null
  balance: string | null
  isConnected: boolean
  isLoading: boolean
  error: string | null
}

const initialState: WalletState = {
  address: null,
  balance: null,
  isConnected: false,
  isLoading: false,
  error: null,
}

export function useWallet() {
  const [state, setState] = useState<WalletState>(initialState)

  const refreshBalance = useCallback(async (address: string) => {
    const balance = await getBalance(address)
    setState((current) => ({ ...current, balance, error: null }))
  }, [])

  const connect = useCallback(async () => {
    setState((current) => ({ ...current, isLoading: true, error: null }))

    try {
      const { isConnected: installed } = await freighterIsInstalled()
      if (!installed) {
        setState((current) => ({
          ...current,
          isLoading: false,
          error:
            'Freighter wallet not found. Install the extension and set it to Testnet.',
        }))
        return
      }

      const { address, error } = await requestAccess()
      if (error) {
        setState((current) => ({
          ...current,
          isLoading: false,
          error: error.message,
        }))
        return
      }

      const balance = await getBalance(address)

      setState({
        address,
        balance,
        isConnected: true,
        isLoading: false,
        error: null,
      })
    } catch (err) {
      setState((current) => ({
        ...current,
        isLoading: false,
        error: err instanceof Error ? err.message : 'Failed to connect wallet.',
      }))
    }
  }, [])

  const disconnect = useCallback(() => {
    setState(initialState)
  }, [])

  const signTransaction = useCallback(
    async (xdr: string): Promise<string> => {
      if (!state.address) {
        throw new Error('Wallet is not connected.')
      }

      const result = await freighterSignTransaction(xdr, {
        networkPassphrase: Networks.TESTNET,
        address: state.address,
      })

      if (result.error) {
        throw new Error(result.error.message)
      }

      return result.signedTxXdr
    },
    [state.address],
  )

  useEffect(() => {
    let cancelled = false

    async function restoreSession() {
      const { isConnected: installed } = await freighterIsInstalled()
      if (!installed) return

      const { address, error } = await getAddress()
      if (error || !address || cancelled) return

      try {
        const balance = await getBalance(address)
        if (cancelled) return

        setState({
          address,
          balance,
          isConnected: true,
          isLoading: false,
          error: null,
        })
      } catch {
        // Ignore restore failures; user can connect manually.
      }
    }

    void restoreSession()

    return () => {
      cancelled = true
    }
  }, [])

  const refresh = useCallback(async () => {
    if (!state.address) return

    setState((current) => ({ ...current, isLoading: true, error: null }))

    try {
      await refreshBalance(state.address)
    } catch (err) {
      setState((current) => ({
        ...current,
        error: err instanceof Error ? err.message : 'Failed to refresh balance.',
      }))
    } finally {
      setState((current) => ({ ...current, isLoading: false }))
    }
  }, [refreshBalance, state.address])

  return {
    ...state,
    connect,
    disconnect,
    refresh,
    refreshBalance: () => (state.address ? refreshBalance(state.address) : Promise.resolve()),
    signTransaction,
  }
}

# Simple Payment dApp

A minimalist Web3 application built for the **Stellar Journey to Mastery — Level 1 White Belt** challenge. This project demonstrates core Stellar fundamentals: Freighter wallet integration, real-time Testnet balance fetching, and native XLM payment submission.

## Project Description

This dApp is a single-page interface for interacting with the **Stellar Testnet**. Users connect their Freighter wallet, view their truncated public key and XLM balance, and send test payments to any valid Stellar address. All transactions are signed through Freighter and submitted to Horizon Testnet with clear success or error feedback.

## Features

- **Wallet Integration** — Connect and disconnect via `@stellar/freighter-api`
- **Balance Monitoring** — Automatic XLM balance fetch from Stellar Horizon Testnet
- **Payment Flow** — Send native XLM to any Testnet recipient address
- **Transaction Feedback** — Success state with transaction hash and Stellar Expert link, or detailed error messages on failure
- **Testnet Only** — Hardcoded to Stellar Testnet (`Networks.TESTNET`)

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool and dev server |
| `@stellar/freighter-api` | Freighter wallet connection and transaction signing |
| `@stellar/stellar-sdk` | Horizon API, transaction building, and submission |

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (included with Node.js)
- [Freighter Wallet](https://www.freighter.app/) browser extension
- Freighter configured to **Testnet**
- A funded Stellar Testnet account ([Friendbot](https://laboratory.stellar.org/#account-creator?network=test))

## Installation

Clone the repository and install dependencies:

```bash
git clone <your-repo-url>
cd stellar-whitebelt
npm install
```

### Required Dependencies

If setting up manually, install the Stellar packages alongside the Vite React template:

```bash
npm install @stellar/freighter-api @stellar/stellar-sdk
```

## Getting Started

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

### Usage

1. Open the dApp in your browser.
2. Click **Connect Wallet** and approve access in Freighter.
3. Confirm your truncated public key and XLM balance appear.
4. Enter a recipient Stellar address and amount in XLM.
5. Click **Send Payment** and sign the transaction in Freighter.
6. Review the transaction hash or error message displayed in the app.

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
├── App.tsx                          # Main application layout and payment orchestration
├── components/
│   ├── Header.tsx                   # Brand header and Testnet badge
│   ├── WalletPanel.tsx              # Connect / disconnect and public key display
│   ├── BalanceDisplay.tsx           # XLM balance with refresh
│   ├── SendPaymentForm.tsx          # Recipient and amount inputs
│   └── TransactionResult.tsx        # Success hash or error feedback
├── hooks/
│   └── useWallet.ts                 # Freighter connection and wallet state
└── lib/
    ├── stellar.ts                   # Horizon balance fetch and payment submission
    └── utils.ts                     # Validation and error parsing helpers
```

## Submission Screenshots

Add screenshots below before submitting on Rise In. Include visual evidence of all Level 1 requirements.

### 1. Wallet Connected State

![Wallet Connected](./docs/screenshots/01-wallet-connected.png)

_Connect Freighter and display the truncated public key._

### 2. Balance Displayed

![Balance Displayed](./docs/screenshots/02-balance-displayed.png)

_XLM balance fetched automatically from Stellar Testnet._

### 3. Payment Form

![Payment Form](./docs/screenshots/03-payment-form.png)

_Recipient address and amount inputs ready for submission._

### 4. Successful Testnet Transaction

![Transaction Success](./docs/screenshots/04-transaction-success.png)

_Success message with transaction hash and Stellar Expert explorer link._

## Verification

After a successful payment, verify the transaction on Stellar Expert:

```text
https://stellar.expert/explorer/testnet/tx/<TRANSACTION_HASH>
```

## Rise In Submission

Submit your public GitHub repository link on the [Rise In Stellar Journey to Mastery](https://www.risein.com/programs/stellar-journey-to-mastery-monthly-builder-challenges) platform under **Level 1 — White Belt**.

Ensure your README includes setup instructions and submission screenshots demonstrating:

- Freighter wallet connection
- Testnet balance display
- Successful Testnet payment with transaction hash

## License

MIT

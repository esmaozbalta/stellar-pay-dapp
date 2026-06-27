interface HeaderProps {
  isConnected: boolean
}

export default function Header({ isConnected }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__title">Simple Payment</span>
        <span className="header__subtitle">Stellar dApp</span>
      </div>
      <div className="header__meta">
        <span className="badge">Testnet</span>
        <span
          className={`status-dot ${isConnected ? 'status-dot--active' : ''}`}
          aria-hidden="true"
        />
      </div>
    </header>
  )
}

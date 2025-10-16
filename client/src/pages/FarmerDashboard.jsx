import { Link, useNavigate } from "react-router-dom";

export default function FarmerDashboard({ connectedAccount, balance, onLogout }) {
  const navigate = useNavigate();

  const handleSignOut = () => {
    onLogout?.();
    navigate("/farmer/login", { replace: true });
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <span className="chip">Farmer Workspace</span>
          <h1>Harvest Batch Console</h1>
          <p>
             Upcoming iterations will let user record harvest
            batches, hand-offs, and consumer-facing provenance data directly on-chain.
          </p>
        </div>
        <div className="dashboard-actions">
          <div className="wallet-pill">
            <span className="label">Wallet</span>
            <code>{connectedAccount ?? "Not connected"}</code>
            <span className="label">Balance</span>
            <code>{balance != null ? `${balance} ETH` : "�"}</code>
          </div>
          <button type="button" className="cta outline" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </header>

      <main className="dashboard-grid">
        <section className="dashboard-card">
          <h2>Upcoming Features</h2>
          <ul>
            <li>Register harvest batches with crop, field, and harvest metadata.</li>
            <li>Attach logistics checkpoints and custody transfers in real time.</li>
            <li>Generate QR claims that consumers can verify via the public ledger.</li>
          </ul>
        </section>
        <section className="dashboard-card">

          <Link className="link-inline" to="/">
            Back to landing page
          </Link>
        </section>
      </main>
    </div>
  );
}

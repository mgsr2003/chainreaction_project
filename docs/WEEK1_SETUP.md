# Week 1 Setup - Food Traceability Blockchain Project

## Goal
Deliver a Vite + React frontend that connects to Hardhat (chain 31337), supports MetaMask wallet authentication, and walks a farmer through a two-step login (wallet + demo credentials) into a role-specific dashboard.

## Prerequisites
- Node.js v18 or newer
- MetaMask browser extension installed and unlocked
- Hardhat CLI (already included in this repo)
- Git for version control

## Folder Layout
```
food-traceability/
|-- contracts/        # Solidity contracts (Week 2+)
|-- docs/             # Documentation, diagrams, weekly notes
|-- client/           # Vite + React frontend
|   |-- index.html
|   `-- src/
|       |-- main.jsx
|       |-- App.jsx
|       |-- pages/
|       |   |-- LandingPage.jsx
|       |   |-- FarmerLoginPage.jsx
|       |   `-- FarmerDashboard.jsx
|       |-- components/
|       |   |-- WalletConnect.jsx
|       |   `-- RolePicker.jsx
|       `-- styles.css
|-- .gitignore
`-- index.html        # Points teammates to the Vite client and workflow
```

## Start the Local Hardhat Network
```bash
# repository root
npx hardhat node
```
The console prints 20 funded test accounts. Copy one private key (the first is the suggested Farmer wallet) and import it into MetaMask via **Account dropdown ? Import account ? Private Key**.

## Frontend Dev Server
```bash
cd client
npm install      # installs Vite, React, react-router-dom, etc.
npm run dev
```
Open the printed URL (default `http://127.0.0.1:5173`). Keep the Hardhat node running while using the app.

## Login Flow (Week 1)
1. On the landing page, use **Switch now** if MetaMask is not on Hardhat (31337).
2. Click **Connect MetaMask** to approve the DApp. The status panel now shows the full account + chain ID.
3. Select the **Farmer** role (default) and click **Farmer login**.
4. On the login screen, confirm the wallet + network badges, then enter credentials `farmer` / `farmer@123`.
5. Success redirects to the Farmer dashboard with placeholder content and Week 1 checklist.

## MetaMask Checklist
- MetaMask network must equal Hardhat Localhost (31337). The UI highlights mismatches.
- Imported Hardhat account should display its full address and balance in MetaMask.
- Switching accounts or networks triggers the status card to refresh automatically.
- Role selection persists between sessions via `localStorage`.

## Week 1 Deliverables
- Glassmorphism landing page with MetaMask connection state, Hardhat network enforcement, and role picker.
- Farmer login page with wallet status, demo credentials, and validation messaging.
- Farmer dashboard stub showing connected wallet and future feature roadmap.
- Documentation (this file) summarising setup, login sequence, and verification steps.

> Smart contract CRUD, event feeds, and QR flows are scheduled for Week 2+

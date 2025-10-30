**Activity 4 â€“ DIDLab ERC-20 Mini DApp**

Repository: mgsr2003/Blockchain_activity_4
Description: A minimal, single-file web DApp that connects to MetaMask on a DIDLab/local chain, loads an ERC-20 token, shows balances, allows transfers, and refreshes automatically on Transfer events.

** Network Configuration (use for local DIDLab / Hardhat)**

RPC	http://100.114.157.9:8545

Chain ID	31337

Private Key: 0X

**Token config**

TOKEN_NAME=CampusCredit

TOKEN_SYMBOL=CAMP

TOKEN_INITIAL=1000000

ðŸ“¦**Prerequisites**

1. Node.js v22.x (optional, for http-server) or Python 3 (for python -m http.server)

2. MetaMask installed in your browser

3. The deployed ERC-20 token address (paste into the app UI)


**âš™ï¸ Quick Setup & Run**

*1. Clone repo*

git clone https://github.com/mgsr2003/Blockchain_activity_4.git
cd Blockchain_activity_4

*2. Node (http-server)*

npx http-server -p 8000

*3. Open the app*

Visit: http://localhost:8000 in your browser.

**ðŸ“ Implementation Plan (step-by-step)**

*1. Single-file frontend*

index.html contains the whole app: HTML + CSS + JS.

Uses ESM CDN imports (no build step) to import viem and helper utilities.

*2. Network switching / Wallet connect*

UI button: Connect & Switch Network.

Triggers wallet_switchEthereumChain and falls back to wallet_addEthereumChain to ensure MetaMask is on the correct chain.

*3. Token load*

User pastes the token contract address in the UI.

App reads token metadata via name(), symbol(), decimals() and balanceOf(account).

*4. Transfers*

UI fields: recipient (0x...) and amount (human-readable).

App converts human amount â†’ token integer using decimals and calls transfer(to, value) (EIP-1559 style gas fields handled by MetaMask).

*5. Live updates*

Subscribes to the ERC-20 Transfer event.

When a Transfer event involves the connected account, the app refreshes the displayed balance automatically.

*6. Persistence*

Saves the selected Team and Token Address to localStorage for quicker re-loads.

**ðŸš€ How to use the DApp (user flow)**

*Configure in UI*

Select your Team (01â€“12) â€” or use Local (if running 127.0.0.1:8545)

Paste the deployed Token Address.

*Connect & Switch Network*

Click Connect & Switch Network and approve the MetaMask prompt.

*Load Token*

Click Load Token â†’ token name, symbol, decimals, and your balance will be shown.

*Transfer Tokens*

Enter recipient (0x...) and amount (e.g., 12.5) â€” human units.

Click Send and confirm in MetaMask.


**ðŸ›  Project Structure**
Blockchain_activity_4/

â””â”€â”€ index.html   # Entire DApp (HTML + CSS + JS)


Single file, ESM imports â€” serve over http:// to avoid browser module import issues with file://.

**âœ… Features Implemented**

ðŸ”— MetaMask integration (connect + network switch)

ðŸ“Š ERC-20 reads: name, symbol, decimals, balanceOf

ðŸ’¸ Token transfers via UI (human-readable amounts)

ðŸ”„ Auto-refresh balance on Transfer events

âž• Add token to MetaMask wallet from UI

ðŸ’¾ Persistence using localStorage

âš¡ Minimal single-file DApp â€” no bundler or build step





**Activity 4 – DIDLab ERC-20 Mini DApp**

This project is a single-file web application that connects to MetaMask on the DIDLab network.
It loads an ERC-20 token, displays balances, allows token transfers, and refreshes automatically when transfer events occur.
**Prerequisites**

Node.js v22.x or Python 3 (for a tiny local web server)

MetaMask installed in your browser

Your deployed ERC-20 token address

**Network Configuration**
RPC : http://127.0.0.1:8545
Chain ID:31337

**Token Config**
TOKEN_NAME=CampusCredit
TOKEN_SYMBOL=CAMP
TOKEN_INITIAL=1000000

**Prerequisites**

Node.js v22.x or Python 3 (for a tiny local web server)

MetaMask is installed in your browser

Your deployed ERC-20 token address.
**Implementation Plan**

1️⃣ Frontend Setup

Created a single index.html file containing HTML + CSS + JS.

Used ESM CDN imports for Viem and Ethereum interaction.

2️⃣ Wallet Connection

Added Connect & Switch Network button → triggers wallet_switchEthereumChain or wallet_addEthereumChain.

3️⃣ Token Loading

User pastes Token Address.

App loads name, symbol, decimals, and user balanceOf.

4️⃣ Transfers

UI allows sending tokens via transfer(to, amount).

Handles decimal conversion for human-friendly amounts.

5️⃣ Live Updates

Subscribes to ERC-20 Transfer events.

Auto-refreshes balance when your account is involved.

6️⃣ Persistence

Saves Team and Token Address to localStorage.

**Using the DApp**

1️⃣ Configure in UI

Select your Team (01–12)

Paste your Token Address

2️⃣ Connect & Load

Click Connect & Switch Network → approve in MetaMask

Click Load Token → view token details & balance

3️⃣ Transfer Tokens

Enter recipient 0x... and amount (e.g., 12.5)

Click Send

Balance auto-refreshes after transfer (or click Refresh Balance)

4️⃣ Optional

Click Add Token to MetaMask → token shows up in wallet
**Project Structure**
Blockchain_activity_4/
└── index.html   # Entire DApp (HTML + CSS + JS)

✅ Features Implemented

🔗 MetaMask integration (connect + network switch)

📊 ERC-20 reads: name, symbol, decimals, balanceOf

💸 Token transfers via UI

🔄 Auto-refresh on Transfer events

➕ Add token to MetaMask wallet

💾 Persistence with localStorage

⚡ Minimal single-file DApp

**Conclusion**

This project demonstrates how a minimal DApp can:

Connect to MetaMask on custom DIDLab networks

Load ERC-20 metadata & balances

Perform transfers with auto-refresh

Persist settings for a smooth user experience

It provides a strong foundation for building real-world decentralized apps.

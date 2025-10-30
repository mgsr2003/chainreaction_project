import { useEffect, useState } from "react";
import { ethers } from "ethers";

const HARDHAT_NETWORK = {
  chainId: "0x7a69", // 31337
  chainName: "Hardhat Localhost",
  nativeCurrency: {
    name: "Test ETH",
    symbol: "ETH",
    decimals: 18
  },
  rpcUrls: ["http://100.114.157.9:8545"],
  blockExplorerUrls: null
};

const HARDHAT_CHAIN_DEC = parseInt(HARDHAT_NETWORK.chainId, 16);

async function ensureHardhatChain(ethereum) {
  try {
    await ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: HARDHAT_NETWORK.chainId }]
    });
  } catch (switchError) {
    if (switchError?.code === 4902) {
      await ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: HARDHAT_NETWORK.chainId,
            chainName: HARDHAT_NETWORK.chainName,
            rpcUrls: HARDHAT_NETWORK.rpcUrls,
            nativeCurrency: HARDHAT_NETWORK.nativeCurrency
          }
        ]
      });
      return;
    }
    throw switchError;
  }
}

const formatDecimalChain = (cid) => {
  if (!cid) return "—";
  try {
    return parseInt(cid, 16);
  } catch (err) {
    return "?";
  }
};

const formatBalance = (weiValue) => {
  try {
    const numeric = Number.parseFloat(ethers.formatEther(weiValue));
    if (!Number.isFinite(numeric)) return null;
    if (numeric === 0) return "0.0000";
    if (numeric >= 1) return numeric.toFixed(4);
    return numeric.toPrecision(4);
  } catch (err) {
    return null;
  }
};

export default function WalletConnect({
  onConnected,
  onDisconnected,
  onChainStatusChange,
  onBalanceChange
}) {
  const [hasMetaMask, setHasMetaMask] = useState(false);
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [isHardhatChain, setIsHardhatChain] = useState(false);
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);

  const clearAccountState = () => {
    setAccount(null);
    setBalance(null);
    onConnected?.(null);
    onBalanceChange?.(null);
    onDisconnected?.();
  };

  const refreshBalance = async (addr) => {
    if (!addr) {
      setBalance(null);
      onBalanceChange?.(null);
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const raw = await provider.getBalance(addr);
      const formatted = formatBalance(raw);
      setBalance(formatted);
      onBalanceChange?.(formatted);
    } catch (err) {
      console.error("Failed to fetch balance", err);
      setBalance(null);
      onBalanceChange?.(null);
    }
  };

  useEffect(() => {
    const { ethereum } = window;
    if (!ethereum) {
      setHasMetaMask(false);
      return;
    }

    setHasMetaMask(true);

    const syncChain = (cid) => {
      const matches = cid?.toLowerCase() === HARDHAT_NETWORK.chainId;
      setChainId(cid);
      setIsHardhatChain(matches);
      onChainStatusChange?.({ chainId: cid, isHardhat: matches });
      if (account) {
        refreshBalance(account);
      }
    };

    const handleAccountsChanged = async (accounts) => {
      if (accounts?.length) {
        const addr = ethers.getAddress(accounts[0]);
        setAccount(addr);
        setError("");
        onConnected?.(addr);
        await refreshBalance(addr);
      } else {
        clearAccountState();
      }
    };

    const handleChainChanged = (cid) => {
      syncChain(cid);
    };

    ethereum
      .request({ method: "eth_accounts" })
      .then(async (accounts) => {
        if (accounts?.length) {
          const addr = ethers.getAddress(accounts[0]);
          setAccount(addr);
          onConnected?.(addr);
          await refreshBalance(addr);
        }
      })
      .catch((err) => console.error("Failed to fetch accounts", err));

    ethereum
      .request({ method: "eth_chainId" })
      .then((cid) => {
        syncChain(cid);
      })
      .catch(() => {
        setChainId(null);
        setIsHardhatChain(false);
        onChainStatusChange?.({ chainId: null, isHardhat: false });
      });

    ethereum.on("accountsChanged", handleAccountsChanged);
    ethereum.on("chainChanged", handleChainChanged);

    return () => {
      if (!ethereum?.removeListener) return;
      ethereum.removeListener("accountsChanged", handleAccountsChanged);
      ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, [account, onConnected, onDisconnected, onChainStatusChange, onBalanceChange]);

  useEffect(() => {
    if (account) {
      refreshBalance(account);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chainId]);

  const connect = async () => {
    try {
      setIsConnecting(true);
      setError("");
      const { ethereum } = window;
      if (!ethereum) {
        throw new Error("MetaMask is not detected. Please install the browser extension.");
      }

      try {
        await ensureHardhatChain(ethereum);
      } catch (err) {
        if (err?.code === 4001) {
          throw new Error("Please approve the Hardhat network request in MetaMask to continue.");
        }
        throw err;
      }

      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      if (accounts?.length) {
        const addr = ethers.getAddress(accounts[0]);
        setAccount(addr);
        onConnected?.(addr);
        await refreshBalance(addr);
      }

      const cid = await ethereum.request({ method: "eth_chainId" });
      const matches = cid?.toLowerCase() === HARDHAT_NETWORK.chainId;
      setChainId(cid);
      setIsHardhatChain(matches);
      onChainStatusChange?.({ chainId: cid, isHardhat: matches });
    } catch (err) {
      console.error(err);
      setError(err?.message ?? "Unable to connect to MetaMask");
    } finally {
      setIsConnecting(false);
    }
  };

  const switchToHardhat = async () => {
    try {
      setIsSwitching(true);
      setError("");
      const { ethereum } = window;
      if (!ethereum) {
        throw new Error("MetaMask is not detected.");
      }
      await ensureHardhatChain(ethereum);
      const cid = await ethereum.request({ method: "eth_chainId" });
      const matches = cid?.toLowerCase() === HARDHAT_NETWORK.chainId;
      setChainId(cid);
      setIsHardhatChain(matches);
      onChainStatusChange?.({ chainId: cid, isHardhat: matches });
      if (account) {
        await refreshBalance(account);
      }
    } catch (err) {
      console.error(err);
      setError(err?.message ?? "Unable to switch network");
    } finally {
      setIsSwitching(false);
    }
  };

  if (!hasMetaMask) {
    return (
      <div className="card-section">
        <p className="error">
          MetaMask is not detected. Install the extension and refresh to sign in.
        </p>
      </div>
    );
  }

  return (
    <div className="card-section">
      <div className={`network-pill ${isHardhatChain ? "ok" : "warn"}`}>
        {isHardhatChain ? "Connected to Hardhat Localhost (31337)" : "Not on Hardhat Localhost"}
        {!isHardhatChain && (
          <button className="pill-action" type="button" onClick={switchToHardhat} disabled={isSwitching}>
            {isSwitching ? "Switching..." : "Switch now"}
          </button>
        )}
      </div>

      <div>
        <button className="cta" onClick={connect} disabled={!!account || isConnecting}>
          {account ? "Wallet Connected" : isConnecting ? "Connecting..." : "Connect MetaMask"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="status">
        <span>
          <b>Connected</b>
          {account ? "Yes" : "No"}
        </span>
        <span>
          <b>Account</b>
          {account ? (
            <code className="status-address" title={account}>{account}</code>
          ) : (
            "—"
          )}
        </span>
        <span>
          <b>Balance</b>
          {balance != null ? `${balance} ETH` : "—"}
        </span>
        <span>
          <b>Chain</b>
          {chainId ? `${chainId} (${formatDecimalChain(chainId)})` : "—"}
        </span>
        <span>
          <b>Expected</b>
          {`${HARDHAT_NETWORK.chainId} (${HARDHAT_CHAIN_DEC})`}
        </span>
      </div>
    </div>
  );
}


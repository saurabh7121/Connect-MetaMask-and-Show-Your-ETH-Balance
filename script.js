const connectButton = document.getElementById("connectButton");
const accountDisplay = document.getElementById("account");
const balanceDisplay = document.getElementById("balance");

async function connectWallet() {
  // Check if MetaMask is installed
  if (window.ethereum) {
    try {
      // Request account access
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      const account = accounts[0];
      accountDisplay.textContent = `Wallet: ${account}`;

      // Create a provider using ethers.js
      const provider = new ethers.BrowserProvider(window.ethereum);

      // Fetch and format balance
      const balance = await provider.getBalance(account);
      const ethBalance = ethers.formatEther(balance);

      balanceDisplay.textContent = `Balance: ${ethBalance} ETH`;
    } catch (error) {
      console.error(error);
      alert("Failed to connect wallet!");
    }
  } else {
    alert("Please install MetaMask from https://metamask.io/");
  }
}

// Listen for button click
connectButton.addEventListener("click", connectWallet);

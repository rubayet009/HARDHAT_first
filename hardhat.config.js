require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config()
require("@nomicfoundation/hardhat-verify");
require("./tasks/block-number.js");
require("./tasks/balance.js");

/** @type import('hardhat/config').HardhatUserConfig */
const sRPC=process.env.SEPOLIA_RPC_URL
const privetKey=process.env.PRIVATE_KEY
const eth_api_key=process.env.ETHERSCAN_API_KEY
//const coin_market=process.env.COIN_MARKET_CAP


// task("balance", "Prints an account's balance")
//   .addParam("account", "The account's address")
//   .setAction(async (taskArgs) => {
//     const balance = await ethers.provider.getBalance(taskArgs.account);

//     console.log(ethers.formatEther(balance), "ETH");
//   });


module.exports = {
  solidity: "0.8.28",
  networks:{
    sepolia:{
     url:sRPC,
     accounts:[privetKey],
     chainId:11155111
    },
    local:{
     url:"http://127.0.0.1:8545/",
     //accounts:["0xf214f2b2cd398c806f84e317254e0f0b801d0643303237d97a22a48e01628897"],
     //accounts:will get from hardhat
     chainId:31337 //thouth its a another chain then hardhat but share the same cahin id
    }
  },
  etherscan: {
    // Your API key for Etherscan
    // Obtain one at https://etherscan.io/
    apiKey: eth_api_key
  },
  gasReporter:{
    enabled:true,
    outputFile:"gas-report.txt",
    noColors:true,
    currency:"USD",
    coinmarketcap: process.env.COIN_MARKET_CAP,
     etherscan:eth_api_key,
     token:"ETH",
  },
  // sourcify: {
  //   // Disabled by default
  //   // Doesn't need an API key
  //   enabled: true
  // }
};

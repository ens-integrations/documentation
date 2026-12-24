const { ethers } = require("ethers") // requires ethers v6.17.0 or later

const provider = new ethers.JsonRpcProvider("https://ethereum-rpc.publicnode.com")
provider.resolveName("eth-usd.data.eth").then((address) => {
  console.log(address)
})

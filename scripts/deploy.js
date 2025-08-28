
const { ethers, run, network ,hre} = require("hardhat");
async function main() {
  const Factory = await ethers.getContractFactory("SimpleStorage");
  console.log("Deploing COntarct");
  const simpleStorage = await Factory.deploy();
  await simpleStorage.waitForDeployment(); 
  // await simpleStorage.deployed();
  console.log(simpleStorage.target);
  //waht happens if we try to deploy a contract on hardhat

  console.log(network.config);
  
//WHATS IS THE PROBLEM
// console.log("Raw chainId:", network.config.chainId);
// console.log("Type of chainId:", typeof network.config.chainId);
// console.log("Full network config:", JSON.stringify(network.config, null, 2));
 if (Number(network.config.chainId) ===11155111 && process.env.ETHERSCAN_API_KEY) {
    console.log("Waiting for block confirmations...");
    // Wait for more confirmations (6 is standard)
    await simpleStorage.deploymentTransaction().wait(6);
    console.log("Verifying contract INSIDE...");
    await verify(simpleStorage.target, []);
  }
const curVal=await simpleStorage.retrieve();
console.log(`Current Val is:${curVal}`);
const trResponse=await simpleStorage.store(7);
await trResponse.wait(1);
const upVal=await simpleStorage.retrieve();
console.log(`Updated value is: ${upVal}`);
const p=await simpleStorage.addPerson("KAS",34);
await p.wait(1);
const person=await simpleStorage.nameToFavoriteNumber("KAS");
console.log(person);

}



async function verify(contractAddress, args) {
  console.log("Verifying contract...");
  try {
    await run("verify:verify", { // Corrected task name ("verify:verify")
      address: contractAddress,
      constructorArguments: args // Corrected parameter name
    });
  } catch (e) {
    if (e.message.toLowerCase().includes("already verified")) {
      console.log("Already verified!");
    } else {
      console.error("Verification error:", e);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

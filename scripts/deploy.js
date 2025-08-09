require("dotenv").config()
const { ethers, run, network } = require("hardhat")

async function main() {
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage")
    console.log("Deploying SimpleStorage...")
    const simpleStorage = await SimpleStorage.deploy()
    await simpleStorage.waitForDeployment()
    const contractAddress = await simpleStorage.getAddress()
    console.log(`SimpleStorage deployed to: ${contractAddress}`)

    if (network.config.chainId !== 31337 && process.env.ETHERSCAN_API_KEY) {
        console.log("Waiting for 6 block confirmations...")
        await simpleStorage.deploymentTransaction().wait(6) // Wait for 6 confirmations
        await verify(contractAddress, [])
}
        const currentValue = await simpleStorage.retrieve()
        console.log(`Current value: ${currentValue}`)

        // Update the current value
        const transactionResponse = await simpleStorage.store(89)
        await transactionResponse.wait(1)
        const updatedValue = await simpleStorage.retrieve()
        console.log(`Updated value is: ${updatedValue}`)
    
}

async function verify(contractAddress, args) {
    console.log("Verifying contract...")
    try {
        await run("verify:verify", {
            address: contractAddress,
            constructorArguments: args,
        })
        console.log("Contract verified successfully!")
    } catch (e) {
        if (e.message.toLowerCase().includes("already verified")) {
            console.log("Contract already verified!")
        } else {
            console.error("Verification failed:", e.message)
        }
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Deployment failed:", error)
        process.exit(1)
    })

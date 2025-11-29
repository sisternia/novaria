import { network } from "hardhat";

async function main() {
  const { viem } = await network.connect({ network: "sepolia" });
  const [wallet] = await viem.getWalletClients();
  const publicClient = await viem.getPublicClient();

  console.log("Deployer:", wallet.account.address);

  const balance = await publicClient.getBalance({
    address: wallet.account.address,
  });
  console.log("Balance:", balance, "wei");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

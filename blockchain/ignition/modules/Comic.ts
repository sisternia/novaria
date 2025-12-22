import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const ComicModule = buildModule("ComicModule", (m) => {
  const comic = m.contract("Comic");

  return { comic };
});

export default ComicModule;

import { getFullnodeUrl } from "@mysten/sui/client";

import { createNetworkConfig } from "@mysten/dapp-kit";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    devnet: {
      url: getFullnodeUrl("devnet"),
      variables: {
        counter: "0x0",
      },
    },
    testnet: {
      url: getFullnodeUrl("testnet"),
      variables: {
        counter:
          "0x7a4391c0121c2cb9c79cf89fc6bf0e99e493b0ccbf9a1bd3c317478d9e4c9477",
      },
    },
    mainnet: {
      url: getFullnodeUrl("mainnet"),
      variables: {
        counter: "0x0",
      },
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };

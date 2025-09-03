import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http } from "wagmi";
// import { polygon } from "wagmi/chains";

// const alchemyApiKey = "alcht_nORjxHkEXY4rHS29RSOZOpggoBblqv";
// const alchemyPolygonUrl = `https://polygon-mainnet.g.alchemy.com/v2/${alchemyApiKey}`;

const maticTestnet = {
  id: 12345,
  name: "Matic test",
  network: "Matic test",
  nativeCurrency: {
    name: "TPools",
    symbol: "TPools",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc-testnet.poolsmobility.com"],
    },
  },
  blockExplorers: {
    default: {
      name: "Pools Explorer",
      url: "https://scan-testnet.poolsmobility.com/",
    },
  },
  testnet: true,
};

export const config = getDefaultConfig({
  chains: [maticTestnet],
  appName: "My RainbowKit App",
  projectId: "YOUR_PROJECT_ID",
  // transports: {
  //   [polygon.id]: http(alchemyPolygonUrl),
  // },
});

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}
export { http };

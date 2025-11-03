import { Connection } from "@solana/web3.js";
import axios from "axios";
import { SUPPORTED_TOKENS } from "./tokens";

let LAST_UPDATED: number | null = null;
let prices: { [key: string]: { usd: number } } = {};

const TOKEN_PRICE_REFRESH_INTERVAL = 60 * 1000; // 1 min

export const connection = new Connection(
  "http://127.0.0.1:8899"
);

const COINGECKO_IDS: Record<string, string> = {
  SOL: "solana",
  USDC: "usd-coin",
  USDT: "tether",
};

export async function getSupportedTokens() {
  const now = Date.now();

  // Only fetch if prices are stale
  if (!LAST_UPDATED || now - LAST_UPDATED > TOKEN_PRICE_REFRESH_INTERVAL) {
    try {
      const response = await axios.get(
        "https://api.coingecko.com/api/v3/simple/price?ids=solana,usd-coin,tether&vs_currencies=usd&x_cg_demo_api_key=CG-HFCdXBM2Qvz4t3UrHW8L5nc3"
      );
      prices = response.data;
      LAST_UPDATED = now;
    } catch (e) {
      console.error("Error fetching token prices:", e);
    }
  }

  // Merge prices into your token list
  return SUPPORTED_TOKENS.map((token) => {
    const cgId = COINGECKO_IDS[token.name];
    const usdPrice = cgId ? prices[cgId]?.usd : null;

    return {
      ...token,
      price: usdPrice?.toString() ?? token.price, // fallback to default if API fails
    };
  });
}

getSupportedTokens().then(console.log);

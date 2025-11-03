import { NextRequest, NextResponse } from "next/server";
import { getAssociatedTokenAddress, getAccount } from "@solana/spl-token";
import { LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import { connection, getSupportedTokens } from "@/lib/constants";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const address = searchParams.get("address") as string;

  if (!address) {
    return NextResponse.json({ error: "Missing address" }, { status: 400 });
  }

  try {
    const supportedTokens = await getSupportedTokens();

    const balances = await Promise.all(
      supportedTokens.map((token) => getAccountBalance(token, address))
    );

    const tokens = supportedTokens.map((token, index) => {
      const balance = balances[index] ?? 0;
      const usdBalance = balance * Number(token.price || 0);
      return {
        ...token,
        balance: balance.toFixed(4),
        usdBalance: usdBalance.toFixed(2),
      };
    });

    const totalBalance = tokens
      .reduce((acc, val) => acc + Number(val.usdBalance), 0)
      .toFixed(2);

    return NextResponse.json({ tokens, totalBalance });
  } catch (error) {
    console.error("Error in GET /api:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

async function getAccountBalance(
  token: {
    name: string;
    mint: string;
    native: boolean;
    decimals: number;
  },
  address: string
) {
  try {
    if (token.native) {
      const balance = await connection.getBalance(new PublicKey(address));
      return balance / LAMPORTS_PER_SOL;
    }

    const ata = await getAssociatedTokenAddress(
      new PublicKey(token.mint),
      new PublicKey(address)
    );

    const account = await getAccount(connection, ata);
    return Number(account.amount) / 10 ** token.decimals;
  } catch (e) {
    return 0; 
  }
}

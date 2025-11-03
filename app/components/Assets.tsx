"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useTokens } from "../api/hooks/useToken";
import { TokenList } from "./Tokenlist";
import { QRCodeCanvas } from "qrcode.react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Link2Icon, ExternalLinkIcon, WalletIcon } from "lucide-react";
import WalletDialog from "./WalletDialog";

function Assets({ publicKey }: { publicKey: string }) {
  const { tokenBalances, loading } = useTokens(publicKey);
  const [copied, setCopied] = useState(false);

  
  useEffect(() => {
    if (copied) {
      const timeout = setTimeout(() => setCopied(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [copied]);

  if (loading) return <div className="p-4 text-gray-500">Loading...</div>;

  const explorerUrl = `https://explorer.solana.com/address/${publicKey}?cluster=mainnet`;

  return (
    <div className="text-slate-500 mt-4">
      <div className="mx-12 py-2 text-lg font-medium">Account assets</div>

      <div className="flex justify-between mx-12 items-center">
        <div className="flex items-end space-x-2">
          <div className="text-5xl font-bold text-black">
            ${Number(tokenBalances?.totalBalance || 0).toFixed(2)}
          </div>
          <div className="text-2xl font-semibold text-slate-500">USD</div>
        </div>

            <WalletDialog
        publicKey={publicKey}
        explorerUrl={explorerUrl}
        buttonLabel="View Wallet"
        icon={<WalletIcon className="w-4 h-4" />}
      />
      </div>

      <TokenList tokens={tokenBalances?.tokens || []} />
    </div>
  );
}

export default Assets;

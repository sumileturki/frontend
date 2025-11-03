"use client";

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { QRCodeCanvas } from "qrcode.react";
import { ExternalLinkIcon, Link2Icon } from "lucide-react";

interface WalletDialogProps {
  publicKey: string;
  explorerUrl: string;
  buttonLabel?: string;
  icon?: React.ReactNode;
}

const WalletDialog: React.FC<WalletDialogProps> = ({
  publicKey,
  explorerUrl,
  buttonLabel = "Your Wallet Address",
  icon,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(publicKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
          {icon && icon}
          {buttonLabel}
        </Button>
      </DialogTrigger>

      <DialogContent className="flex flex-col items-center justify-center space-y-4 p-6">
        <DialogHeader>
          <DialogTitle>Your Wallet Address</DialogTitle>
        </DialogHeader>

        <div className="relative">
          <QRCodeCanvas
            value={publicKey}
            size={200}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
            includeMargin={true}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white rounded-full p-2 shadow-md">
              <Link2Icon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <Button onClick={handleCopy} className="w-full">
          {copied ? "Copied!" : "Copy Wallet Address"}
        </Button>

        <Button
          onClick={() => window.open(explorerUrl, "_blank")}
          className="w-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center gap-2"
          variant="outline"
        >
          <ExternalLinkIcon className="w-4 h-4" />
          View on Solana Explorer
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default WalletDialog;

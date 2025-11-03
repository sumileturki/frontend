"use client";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import Assets from "./Assets";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { TabButton } from "./TabBotton";
import { Swap } from "./Swap";
import WalletDialog from "./WalletDialog";
import { WalletIcon } from "lucide-react";
import { PublicKey } from "@solana/web3.js";

type Tab = "tokens" | "send" | "add_funds" | "swap" | "withdraw";
const tabs: { id: Tab; name: string }[] = [
  { id: "tokens", name: "Tokens" },
  { id: "send", name: "Send" },
  { id: "add_funds", name: "Add funds" },
  { id: "withdraw", name: "Withdraw" },
  { id: "swap", name: "Swap" },
];

const explorerUrl = `https://explorer.solana.com/address/${PublicKey}?cluster=mainnet`;

const ProfileCard = ({ publicKey }: { publicKey: string }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<Tab>("tokens");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  if (status === "authenticated") {
    return (
      <div className="flex p-8 justify-center ">
        <div className="max-w-4xl bg-white rounded shadow w-full p-12">
          <Greeting
            image={session?.user?.image ?? "/default-avatar.png"}
            name={session?.user?.name ?? "User"}
          />
          <div className="flex mt-6">
            {" "}
            {tabs.map((tab) => (
              <TabButton
                key={tab.id}
                active={selectedTab === tab.id}
                onClick={() => setSelectedTab(tab.id)}
              >
                {tab.name.toLocaleUpperCase()}
              </TabButton>
            ))}
          </div>

          {selectedTab === "tokens" && <Assets publicKey={publicKey} />}
          {selectedTab === "swap" && <Swap publicKey={publicKey} />}
          {selectedTab === "add_funds" && (
            <WalletDialog
              publicKey={publicKey}
              explorerUrl={explorerUrl}
              buttonLabel="View Wallet"
              icon={<WalletIcon className="w-4 h-4" />}
            />
          )}
        </div>
      </div>
    );
  }
};

function Greeting({ image, name }: { image: string; name: string }) {
  return (
    <div className="flex  gap-2.5">
      <Image
        src={image}
        alt={name}
        width={64}
        height={64}
        className="rounded-full"
      />{" "}
      <p className="mt-2 text-xl font-bold">
        {" "}
        Welcome back,<span className="text-blue-400"> {name}!</span>
      </p>
    </div>
  );
}

export default ProfileCard;

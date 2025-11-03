"use client";
import { Button } from "@/components/ui/button";
import { Link2Icon } from "lucide-react";
import { signIn, signOut, useSession } from "next-auth/react";
import {useRouter} from "next/navigation"
import React from "react";

const Appbar = () => {
  const session = useSession();
  const router = useRouter();

  return (
    <div className=" border-b px-2 py-3 flex justify-between">
      <div className=" flex item-center justify-center gap-2  font-extrabold pl-2.5 pt-1 text-xl text-blue-300 cursor-pointer" onClick={()=>router.push("/")}>TipLink 
        <Link2Icon className="pt-1"/> </div>

      <div>
        {session.data?.user ? (
          <Button onClick={() => signOut()}>Sign Out</Button>
        ) : (
          <Button onClick={() => signIn()}>Sign In</Button>
        )}
      </div>
    </div>
  );
};

export default Appbar;

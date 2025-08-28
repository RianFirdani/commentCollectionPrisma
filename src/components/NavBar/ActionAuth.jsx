import React from "react";
import { getUserSession } from "@/libs/auth-libs";
import Link from "next/link";

const ActionAuth = async () => {
  const user = await getUserSession();
  const label = user ? "Sign Out" : "Sign in";
  const labelUrl = user ? "/api/auth/signout" : "/api/auth/signin";
  return (
    <div className="text-white gap-4">
      {user ? (
        <Link
          href={"/user/dashboard"}
          className="bg-cyan-500 transition-all hover:text-black px-12 py-1"
        >
          Dashboard
        </Link>
      ) : null}
      <Link
        href={labelUrl}
        className="bg-cyan-500 transition-all hover:text-black px-12 py-1"
      >
        {label}
      </Link>
    </div>
  );
};

export default ActionAuth;

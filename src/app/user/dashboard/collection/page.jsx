import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowSquareLeft } from "@phosphor-icons/react";
import Header from "@/components/Dashboard/Header";
import { getUserSession } from "@/libs/auth-libs";
import { getApi } from "@/libs/api-libs";
import prisma from "@/libs/prisma";

const Page = async () => {
  const user = await getUserSession();
  const collection = await prisma.collection.findMany({
    where: { user_email: user.email },
  });
  return (
    <section className="mt-4 w-full">
      <Header title={"My Collection"} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ">
        {collection.map((collect) => {
          return (
            <Link
              href={`detail/${collect.mal_id}`}
              className="relative border-2 border-indigo-500"
            >
              <Image
                src={`${collect.anime_image}`}
                width={150}
                height={100}
                className="w-full"
              />
              <div className="absolute flex items-center justify-center bottom-0 w-full bg-indigo-500 h-16">
                <h5 className="text-xl text-center">{collect.anime_title}</h5>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Page;

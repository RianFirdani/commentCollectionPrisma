import Image from "next/image";
import AnimeList from "@/components/AnimeList/Page";
import { getApi, getRecommendation, randomizeData } from "@/libs/api-libs";
import { RecordIcon } from "@phosphor-icons/react";
import Header from "@/components/Header/page";

export default async function Home() {
  const api = await getApi("top/anime");
  let recomend = await getRecommendation("recommendations/anime", "entry");
  recomend = randomizeData(recomend, 4);
  return (
    <>
      <section>
        <div className="p-2 gap-4">
          <Header
            Title={"Paling Populer"}
            Link={"/populer"}
            LinkTitle={"Lihat Semua"}
          />
          <AnimeList api={api} />
        </div>
      </section>
      <section>
        <div className="p-2 gap-4">
          <Header
            Title={"Rekomendasi"}
          />
          <AnimeList api={recomend} />
        </div>
      </section>
    </>
  );
}

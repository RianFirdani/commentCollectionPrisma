import AnimeList from "@/components/AnimeList/Page";
import {getApi} from "@/libs/api-libs"

const page = async ({ params }) => {
  const api = await getApi("manga",`q=${params.keyword}`)
  return (
    <div>
      <AnimeList api={api} />
    </div>
  );
};

export default page;

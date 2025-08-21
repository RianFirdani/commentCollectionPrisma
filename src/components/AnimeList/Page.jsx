import Image from "next/image"
import Link from "next/link"

const AnimeList = ({api})=>{
    return(
        <div className="grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 ml-25">
            {api.data?.map(anime=>{
                return(
                    <Link href={`detail/${anime.mal_id}`}>
                    <Image src={anime.images.webp.image_url} width={150} height={100} className="cursor-pointer" />
                    <h1>{anime.title}</h1>
                    </Link>
                )
            })}
        </div>
    )
}

export default AnimeList
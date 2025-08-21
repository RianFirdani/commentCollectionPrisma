import { getApi } from '@/app/libs/api-libs' 
import VideoPlayer from '@/components/utils/VideoPlayer'
import Image from 'next/image'

const Page = async ({params}) => { 
  const {id} = await params
  const anime = await getApi(`anime/${id}`) 
  return ( 
  <> 
  <div className="pt-4 px-4 ">
     <h3 className='text-2xl text-black'>{anime.data.title} - {anime.data.year}</h3> 
     <div className="pt-4 px-4 flex gap-2 text-black overflow-x-auto">
      <div className="2-36 flex flex-col justify-center items-center roounded boroder border-black p-2">
         <h3>Peringkat</h3>
         <p>{anime.data.rank}</p>
      </div>
      <div className="2-36 flex flex-col justify-center items-center roounded boroder border-black p-2">
         <h3>Score</h3>
         <p>{anime.data.score}</p>
      </div>
      <div className="2-36 flex flex-col justify-center items-center roounded boroder border-black p-2">
         <h3>Peringkat</h3>
         <p>{anime.data.rank}</p>
      </div>
      <div className="2-36 flex flex-col justify-center items-center roounded boroder border-black p-2">
         <h3>Anggota</h3>
         <p>{anime.data.members}</p>
      </div>
      <div className="2-36 flex flex-col justify-center items-center roounded boroder border-black p-2">
         <h3>Episode</h3>
         <p>{anime.data.episodes}</p>
      </div>
     </div>
     <div className="pt-4 px-4 gap-2 text-black flex  sm:flex-nowrap flex-wrap">
      <Image 
      src={anime.data.images.webp.image_url}
      alt={anime.data.images.jpg.image_url}
      width ={150}
      height ={100}
      className="w-full rounded object-cover"
      />
      <p className='text-jusitfy text-xl'>{anime.data.synopsis}</p>
     </div>
  </div>
  <VideoPlayer ytID={anime.data.trailer.youtube_id} />
   </> ) 
}

export default Page
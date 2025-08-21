"use client"

import React, { useEffect, useState } from 'react'
import HeaderMenu from '../../components/utils/HeaderMenu'
import Pagination from '../../components/utils/Pagination'
import AnimeList from '../../components/AnimeList/Page'
import {getApi} from "@/libs/api-libs"

const page = () => {
    const [page,setPage] = useState(1)
    const [Anime,setAnime] = useState([])

    const fetchAnime = async ()=>{
        const api = await getApi("top/anime",`page=${page}`)
  setAnime(api)
    }

    useEffect(()=>{
      fetchAnime()
    },[page])


  return (
    <div>
        <HeaderMenu page={page}/>
        <AnimeList api={Anime}/>
        <Pagination setPage={setPage} page={page} lastPage={Anime.pagination?.last_visible_page} />
    </div>
  )
}

export default page
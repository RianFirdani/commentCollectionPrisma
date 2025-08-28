import Header from '@/components/Dashboard/Header'
import { getUserSession } from '@/libs/auth-libs'
import prisma from '@/libs/prisma'
import Link from 'next/link'
import React from 'react'

const page = async() => {
    const user = await getUserSession()
    const comments = await prisma.comment.findMany({where : {user_email : user.email}})

  return (
    <section className="mt-4 px-4 w-full">
    <Header title={"My Comment"} />
        <div className='grid grid-cols-1 py-4 pt-8 gap-4' >
          {comments.map(comment=>{
            <Link href={`detail/${comment.mal_id}`} key={comment.id} className='bg-amber-200 text-color-dark p-4'>
              <p className='text=sm'>{comment.anime_title}</p>
              <p className='italic'>{comment.comment}</p>
            </Link>
          })}
        </div>
    </section>
  )
}

export default page
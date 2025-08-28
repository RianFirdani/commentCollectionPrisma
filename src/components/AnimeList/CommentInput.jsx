"use client";

import { useState } from "react";
import { useRouter } from 'next/navigation'


const CommentInput = ({ mal_id, user_email, username , anime_title}) => {
  const [comment, setComment] = useState("");
  const [isCreated, setIsCreated] = useState(false);
  const router = useRouter()

  const handleInput = (e) => {
    setComment(e.target.value);
  };

  const handleButton = async (e) => {

    e.preventDefault();

    const data = { mal_id, user_email, comment, username,anime_title };

    const response = await fetch("/api/v1/comment", {
      method: "POST",
      body: JSON.stringify(data),
    });
    const postComment = await response.json();
    if (postComment.status == 200) {
      setIsCreated(true);
      setComment("")
      router.refresh()
    }
  };
  return (
      <div className="text-black flex-col gap-2">
        {isCreated && <p> Komentar Terkirim </p>}
        <textarea onChange={handleInput} className="w-full h-32 text-xl" value={comment} />
        <button onClick={handleButton} className="w-52 py-2 px-3 bg-indigo-500">
          Posting Komentar
        </button>
      </div>
    );
};

export default CommentInput;

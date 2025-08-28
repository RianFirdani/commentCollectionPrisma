"use client";
import { TruckTrailerIcon } from "@phosphor-icons/react";
import React, { useState } from "react";

const CollectionButton = ({ mal_id, user_email, anime_title, anime_image }) => {
  const [isCreated, setIsCreated] = useState(false);

  const handleCollection = async (e) => {
    e.preventDefault();

    const data = { mal_id, user_email, anime_title, anime_image };

    const response = await fetch("/api/v1/collection", {
      method: "POST",
      body: JSON.stringify(data),
    });
    const collection = await response.json();
    if (collection.status == 200) {
      setIsCreated(true);
    }
  };

  return (
    <>
      {isCreated ? (
        <p className="text-black text-2xl">Berhasil Ditambahkan</p>
      ) : (
        <button
          onClick={handleCollection}
          className="bg-yellow-300 px-2 py-1 text-white"
        >
          Add To Collection
        </button>
      )}
    </>
  );
};

export default CollectionButton;

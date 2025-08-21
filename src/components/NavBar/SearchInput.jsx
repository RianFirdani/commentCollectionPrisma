"use client";

import { useRouter } from "next/navigation";
import { useRef } from "react";
import { MagnifyingGlass } from "@phosphor-icons/react";

const SearchInput = () => {
  const searchRef = useRef();
  const router = useRouter();

  const Searching = (event) => {
    event.preventDefault();
    const keyword = searchRef.current.value;
    router.push(`/search/${keyword}`);
  };

  const handleEnter = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const keyword = searchRef.current.value;
      router.push(`/search/${keyword}`);
    }
  };

  return (
    <div className="relative">
      <input
        type="text"
        name=""
        id=""
        className="w-full rounded text-black bg-white p-2"
        ref={searchRef}
        onKeyDown={handleEnter}
      />
      <button className="absolute end-2 top-2 " onClick={Searching}>
        <MagnifyingGlass size={24} color="black" />
      </button>
    </div>
  );
};

export default SearchInput;

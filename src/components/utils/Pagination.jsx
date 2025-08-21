import React from "react";

const Pagination = ({ setPage, page, lastPage }) => {
  const scrollTop = () => {
    scrollTo({
      behavior: "smooth",
      top: 0,
    });
  };

  const handleNext = () => {
      scrollTop()
    return setPage((prevstate) => prevstate + 1); 
  };

  const handlePrev = () => {
    setPage((prevstate) => {
      if (prevstate < 1) {
        return;
      } else {
        scrollTop()
        return prevstate - 1;
      }
    });
  };
  return (
    <div className="text-black text-2xl text-center item-center - gap-4 p-2">
      <button
        onClick={handlePrev}
        className="transition-all hover:text-indigo-500"
      >
        Prev
      </button>
      <p>
        {page} of {lastPage}
      </p>
      <button
        onClick={handleNext}
        className="transition-all hover:text-indigo-500"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

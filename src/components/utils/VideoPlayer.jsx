"use client";
import { XCircle } from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";
import YouTube from "react-youtube";

const VideoPlayer = ({ ytID }) => {
  const option = {
    width: "300",
    height: "250",
  };

  const [ isOpen, setIsOpen ] = useState(true);

  const handlePlayer = () => {
    setIsOpen((prevState) => !prevState);
  };

  const Player = () => {
    return (
      <div className="fixed bottom-2 right-2">
        <button
          className="text-black float-right px-3 mb-2"
          onClick={handlePlayer}
        >
          <XCircle size={32} />
        </button>
        <YouTube
          videoId={ytID}
          onReady={(e) => e.target.pauseVideo()}
          opts={option}
        />
      </div>
    );
  };

  const ButtonOpenTrailer = () => {
    return (
    
       <button
        className="rounded fixed bottom-5 rigtht-5 2-32 bg-black text-white transition-all hover:text-indigo-500 shadowo-xl"
        onClick={handlePlayer}
      >
        Tonton Trailer
      </button>
 
    );
  };

  return isOpen ? <Player /> : <ButtonOpenTrailer />;
};

export default VideoPlayer;

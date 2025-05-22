import React from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../../context";

const Details = () => {
  const { id } = useParams();
  const { movies } = useAppContext();
  console.log(movies?.results[0]?.overview);
  

  const moviDescription = movies?.results?.find((e) => e.id == id);

  return (
    <>
      <div className="bg-cyan-950 h-screen w-full flex flex-col py-10 items-center gap-y-20">
        <div className=" bg-white/10 text-white shadow-md rounded-lg p-3 flex gap-8 w-[70%] h-[90%]">
          <img
            src={
              moviDescription?.poster_path
                ? `https://image.tmdb.org/t/p/w500${moviDescription?.poster_path}`
                : "/no-image.png"
            }
            alt=""
            className=" rounded-2xl"
          />
          <div className="w-1/2 flex flex-col gap-y-3 py-7">
            <h1 className="text-[2rem] font-bold">
              {moviDescription?.original_title}
            </h1>
            <h1 className="text-[1rem] font-semibold">Langue : {moviDescription?.original_language}</h1>
            <h1 className="text-[1rem] font-semibold text-white flex flex-col gap-y-2">Description : <span className="ps-5 text-[0.9rem] font-normal">{moviDescription?.overview}</span></h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Details;

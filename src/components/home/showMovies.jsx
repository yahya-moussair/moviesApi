import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context";
import { Link } from "react-router-dom";

const ShowMovies = () => {
  const { movies } = useAppContext();
  const [moviesFilter, setMoviesFilter] = useState([]);
  const [value, setValue] = useState("");
  useEffect(() => {
    if (movies?.results?.length) {
      setMoviesFilter(movies.results);
    }
  }, [movies]);
  console.log(moviesFilter);
  const handelChange = (e) => {
    const SearchChange = e.target.value;
    setValue(SearchChange);
    if (SearchChange !== "") {
      const FilterMovies = movies?.results?.filter((e) =>
        e.original_title.toLowerCase().includes(SearchChange.toLowerCase())
      );
      setMoviesFilter(FilterMovies);
    } else {
      setMoviesFilter(movies.results);
    }
  };
  return (
    <div className="bg-cyan-950 h-max w-full flex flex-col py-20 items-center gap-y-20">
      <input
        type="text"
        className="w-[50%] bg-white rounded-2xl focus:outline-none py-2 px-3 text-2xl text-center"
        placeholder="Enter the name of movies"
        value={value}
        onChange={handelChange}
      />

      <div className="grid grid-cols-4 gap-y-10 gap-x-5 mx-auto w-[80%]">
        {moviesFilter.map((e, index) => (
          <Link to={"/details/" + e.id} key={index}>
            <div
              className="flex flex-col gap-3 bg-white/10 text-white shadow-md rounded-lg p-3 items-center text-center cursor-pointer hover:scale-105 transition-all duration-300"
            >
              <img
                src={
                  e.poster_path
                    ? `https://image.tmdb.org/t/p/w500${e.poster_path}`
                    : "/no-image.png"
                }
                className="rounded-xl w-full"
                alt={e.original_title}
              />
              <div className="flex flex-col gap-y-1">
                <h1 className="text-[1.1rem] font-bold">{e.original_title}</h1>
                <h1 className="text-[0.9rem] font-normal">
                  Year: {e.release_date?.split("-")[0]}
                </h1>
                <h1 className="text-[0.9rem] font-normal">
                  Language: {e.original_language?.toUpperCase()}
                </h1>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShowMovies;

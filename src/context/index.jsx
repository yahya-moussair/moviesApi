import React, { createContext, useContext, useEffect, useState } from "react";

const MyContext = createContext();
const MyProvider = ({ children }) => {
  const [movies, setMovies] = useState();
  const getMovies = async () => {
    let response = await fetch(
      "https://api.themoviedb.org/3/movie/popular?api_key=d658b100138fa9f8f628a562f4f7fe6f"
    );

    const data = await response.json();
    setMovies(data);
  };
  useEffect(() => {
    getMovies()
  }, []);
  const data = {
    movies
  };
  return <MyContext.Provider value={data}>{children}</MyContext.Provider>;
};

const useAppContext = () => useContext(MyContext);

export { MyProvider, useAppContext };

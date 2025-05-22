import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import Error from "./pages/error";
import { MyProvider } from "./context";
import Details from "./components/about/details";

const App = () => {
  return (
    <>
      <MyProvider>
        <Routes>
          <Route path="*" element={<Error />} />
          <Route path="/" element={<Home />} />
          <Route path="/details/:id" element={<Details />} />
        </Routes>
      </MyProvider>
    </>
  );
};

export default App;

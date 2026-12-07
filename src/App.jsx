import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Card from "./components/Card";
const App = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <div>
        <Card />
        <Card />
        <Card />
      </div>
    </>
  );
};

export default App;

import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Card from "./components/Card";
import Footer from "./components/Footer";
import Profile from './assets/profile-1.jpg'
const App = () => {
  return (
    <>
      <Header />
      <HeroSection />
      <div>
        <Card  name="Ahmed" description="abc"  age={43} img={Profile}/>
        <Card  name="Dawood" description="mno" age={34} img={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtubasEwCoRq5ur8K4ds5z_-juYeFFvM4-U6Bkwefz4T0XFAxj69iZ-jRj&s=10"}/>
        <Card name="Ali" description="xyz" age={23} img={"https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"}/>
      </div>
      <Footer />
    </>
  );
};

export default App;

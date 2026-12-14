import React from "react";
import Navbar from "../components/Navbar.jsx";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col mithaq-grid-bg">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Header />
      </main>
      <Footer />
    </div>
  );
};

export default Home;

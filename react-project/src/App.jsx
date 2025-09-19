import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Products from "./components/Products";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Header />
      <Products />
      <Footer />
    </div>
  );
}

export default App;

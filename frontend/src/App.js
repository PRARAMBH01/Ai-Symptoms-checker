import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SymptomsForm from "./pages/SymptomsForm";
import Result from "./pages/Result";

function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "1rem", maxWidth: 900, margin: "0 auto" }}>
        <Home />
        <SymptomsForm />
        <Result />
      </main>
      <Footer />
    </div>
  );
}

export default App;

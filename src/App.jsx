import { useState } from "react";
import Navbar from "./components/Navbar";
import "./App.css";
import Main from "./components/Main";
import Login from "./components/Login";
import Courses from "./components/Courses";
import Footer from "./components/Footer";

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <Navbar openLogin={() => setShowLogin(true)} />
      <Main openLogin={() => setShowLogin(true)} />
      <Courses/>
      <Footer/>

      {showLogin && <Login close={() => setShowLogin(false)} />}
    </>
  );
}

export default App;

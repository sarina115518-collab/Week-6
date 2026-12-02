//sarina_115518
import { useEffect, useState } from "react";

import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

import "./App.css";

function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextPath) => {
    if (nextPath !== window.location.pathname) {
      window.history.pushState({}, "", nextPath);
      setPath(nextPath);
    }
  };

  let page;
  if (path === "/about") page = <About />;
  else if (path === "/contact") page = <Contact />;
  else page = <Home />;

  return (
    <>
      <Navbar path={path} onNavigate={navigate} />
      {page}
    </>
  );
}

export default App;
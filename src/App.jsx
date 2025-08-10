import { createContext, useState } from "react";
import "./App.css";
import Content from "./components/Content";
import Footer from "./components/Footer";
import Header from "./components/Header";

export let userContext = createContext();

function App() {
  const [user, setUser] = useState("tamil");

  return (
    <userContext.Provider value={user}>
      <div className="App">
        <Header />
        <Content />
        <Footer />
      </div>
    </userContext.Provider>
  );
}

export default App;

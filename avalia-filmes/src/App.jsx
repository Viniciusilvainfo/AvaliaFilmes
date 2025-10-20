import { useState } from "react";
// import reactLogo from "./assets/react.svg";
import TopBar from "./components/TopBar.jsx";
import Filmes from "./components/Filmes.jsx";
// import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [filmes, setFilmes] = useState(0);

  async function obtemFilmes(query = "") {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=36e7c15df6f6e93944dae4a151b286a2&query=${query}`
      );

      const data = await response.json();

      console.log(data);

      setFilmes(data);
    } catch (error) {
      console.error("Erro ao obter filmes:", error);
    }
  }

  return (
    <div>
      <TopBar obtemFilmes={obtemFilmes} /> <Filmes filmes={filmes} />
    </div>
  );
}

export default App;

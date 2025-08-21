import Home from "./pages/home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import PokemonDetails from "./pages/PokemonDetails";
import PokemonAbilities from "./pages/PokemonAbilities";
// import Auth from "./pages/Auth";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/auth" element={<Auth />} /> */}
          <Route path="/" element={<Home />} />
          <Route path="/:count" element={<Home />} />
          <Route path="/pokemon/:name" element={<PokemonDetails />} />
          <Route
            path="/pokemon/:name/:ability"
            element={<PokemonAbilities />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

import React, { useState, useEffect } from "react";
import axios from "axios";
// import { useNavigate } from "react-router-dom";
import "../App.css";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { useParams, useNavigate } from "react-router-dom";
// import LogoutButton from "./Logout";
// import LogoutPage from "./Logout";

const Home = () => {
  const [cards, setcards] = useState([]);
  const { count: countParam } = useParams();
  const initialCount = parseInt(countParam) || 0;
  const [count, setcount] = useState(initialCount);
  const [loading, setloading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    navigate(`/${count}`);
    fetchcards();
  }, [count]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") {
        setcount((prev) => prev - 10);
      } else if (e.key === "ArrowRight") {
        setcount((prev) => prev + 10);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // console.log(setcount);

  // const fetchcards = async () => {
  //   try {
  //     const res = await axios.get(
  //       `https://pokeapi.co/api/v2/pokemon/?limit=20&offset=${count}`
  //     );
  //     const newRespArr = res.data.results.map(async (item) => {
  //       return { name: item.name, bioData: (await axios.get(item.url)).data };
  //     });
  //     setcards(await Promise.all(newRespArr));
  //   } catch (error) {
  //     console.error("Cards not found: ", error);
  //   }
  // };

  //   const handleCardClick = (name) => {
  //   navigate(`/${name}`);
  // };

  const fetchcards = async () => {
    try {
      setloading(true);
      const res = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/?limit=18&offset=${count}`
      );
      const results = res.data.results;
      const detailedCards = [];

      for (const item of results) {
        const detailRes = await axios.get(item.url);
        detailedCards.push({
          name: item.name,
          bioData: detailRes.data,
        });
      }
      setloading(false);
      setcards(detailedCards);
    } catch (error) {
      console.error("Cards not found: ", error);
    }
  };

  const handelAdd = () => {
    const newAdd = count + 10;
    setcount(newAdd);
  };
  const handelSub = () => {
    const newSub = count - 10;
    if (newSub >= 0) {
      setcount(newSub);
    }
  };

  // const handleCardClick = (poke) => {
  //   setSelectedPokemon(poke);
  // };

  return (
    <div>
      {/* <LogoutButton /> */}

      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
        Pokémon List
      </h1>
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <CircularProgress />
        </Box>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1.5rem",
          }}
        >
          {cards.map((poke, ind) => {
            return (
              <div
                key={ind}
                onClick={() => navigate(`/pokemon/${poke.name}`)}
                style={{
                  width: "200px",
                  padding: "1rem",
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  textAlign: "center",
                  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                  backgroundColor: "#f9f9f9",
                  transition: "transform 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <img
                  src={poke.bioData.sprites.front_default}
                  alt={poke.name}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "contain",
                  }}
                />
                <p
                  style={{
                    marginTop: "0.5rem",
                    fontWeight: "bold",
                    textTransform: "capitalize",
                  }}
                >
                  {poke.name}
                </p>
              </div>
            );
          })}
        </div>
      )}
      <div
        className="center"
        style={{ textAlign: "center", marginTop: "2rem" }}
      >
        <div className="pagination" style={{ display: "inline-block" }}>
          <button onClick={handelSub}>&laquo;</button>
          <button>{count}</button>
          <button onClick={handelAdd}>&raquo;</button>
        </div>
      </div>
    </div>
  );
};

export default Home;

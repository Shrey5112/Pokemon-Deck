import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import axios from "axios";
import "../App.css";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const PokemonDetails = () => {
  const { name } = useParams();
  const [details, setDetails] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${name}`
        );
        setDetails(res.data);
      } catch (error) {
        console.error("Error fetching Pokémon details:", error);
      }
    };
    fetchDetails();
  }, [name]);
  
  const handleBackClick = () => {
    navigate(`/`); // or wherever you want to go back to (like "/pokemon-list")
  };


  if (!details)
    return (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Box>
    );

  return (
    <div className="details-container">
    <div className="pokemon-details">
    <ArrowBackIcon onClick={handleBackClick} style={{ cursor: "pointer" }} />
      <h2>{details.name.toUpperCase()}</h2>
      <img src={details.sprites.front_default} alt={details.name} />

      <div className="info">
        <p>
          <strong>Height:</strong> {details.height}
        </p>
        <p>
          <strong>Weight:</strong> {details.weight}
        </p>
        <p>
          <strong>Base Experience:</strong> {details.base_experience}
        </p>
      </div>

      <div className="section">
        <h3>Types</h3>
        <ul>
          {details.types.map((typeObj, index) => (
            <li key={index}>{typeObj.type.name}</li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h3>Abilities</h3>
        <ul>
          {details.abilities.map((abilityObj, index) => (
            <li key={index}>
              <NavLink
                to={`/pokemon/${details.name}/${abilityObj.ability.name}`}
                className="ability-button"
                style={({ isActive, isPending, isTransitioning }) => {
                  return {
                    fontWeight: isActive ? "bold" : "",
                    color: isPending ? "red" : "black",
                    viewTransitionName: isTransitioning ? "slide" : "",
                  };
                }}
              >
                {abilityObj.ability.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
  );
};

export default PokemonDetails;

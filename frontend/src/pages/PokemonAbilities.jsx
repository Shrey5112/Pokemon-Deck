import React from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import PokemonDetails from "./PokemonDetails";

const PokemonAbilities = () => {
  const { name, ability } = useParams();
  console.log(">>", name);
  console.log(">>", ability);
  const [details, setdetails] = useState(null);

  useEffect(() => {
    if (ability) fetchabilities();
  }, [ability]);

  const fetchabilities = async () => {
    try {
      const res = await axios.get(
        `https://pokeapi.co/api/v2/ability/${ability}`
      );
      setdetails(res.data);
      //   console.log(">>!!!!!!>>>>>", res);
    } catch (error) {
      console.log(error);
    }
  };

  if (!details)
    return (
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Box>
    );
  console.log(">>>>>", details.effect_entries);
  console.log(">>>>>", details.effect_entries[0]);
  console.log(details.effect_changes);
//   return (
//     <div>
//       <h2> {details.name}</h2>
//       <ul>
//         {details.effect_changes.map((arr, ind) => (
//           <li key={ind}>
//             {arr.effect_entries.effect}
//             {/* {arr.effect_entries.language.name} */}
//           </li>
//         ))}
//       </ul>
//       <ul>
//         {details.effect_entries.map((eff, index) => (
//           <>{eff.language.name == "en" && <li key={index}>{eff.effect}</li>}</>
//         ))}
//       </ul>
//       {/* <ul>{details.flavor_text_entries}</ul> */}
//       <ul>{details.generation.name}</ul>
//     </div>
//   );
return (
  <div className="ability-layout">
    <div className="details-left">
      <PokemonDetails />
    </div>

    <div className="abilities-right">
      <h2>{details.name.toUpperCase()}</h2>

      <div className="ability-label">Effect Changes</div>
      <ul className="ability-list">
        {details.effect_changes.map((change, ind) =>
          change.effect_entries
            .filter((entry) => entry.language.name === "en")
            .map((entry, i) => (
              <li key={`${ind}-${i}`}>{entry.effect}</li>
            ))
        )}
      </ul>

      <div className="ability-label">Ability Effects</div>
      <ul className="ability-list">
        {details.effect_entries
          .filter((eff) => eff.language.name === "en")
          .map((eff, index) => (
            <li key={index}>{eff.effect}</li>
          ))}
      </ul>

      <div className="ability-label">Generation</div>
      <p>{details.generation.name}</p>
    </div>
  </div>
);
};

export default PokemonAbilities;

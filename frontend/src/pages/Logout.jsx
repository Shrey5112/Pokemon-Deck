// // components/LogoutButton.js
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { supabase } from "./Auth";

// const LogoutButton = () => {
//   const navigate = useNavigate();

//   const signOut = async () => {
//     const { error } = await supabase.auth.signOut();
//     if (error) {
//       console.error("Logout failed:", error.message);
//       // Optionally show a toast or alert
//       return;
//     }

//     // Successful logout — redirect to /auth
//     navigate("/auth");
//   };

//   return (
//     <button
//       onClick={signOut}
//       style={{
//         padding: "10px 20px",
//         backgroundColor: "#e63946",
//         color: "white",
//         border: "none",
//         borderRadius: "8px",
//         cursor: "pointer",
//         fontWeight: "bold",
//       }}
//     >
//       Logout
//     </button>
//   );
// };

// export default LogoutButton;

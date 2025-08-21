// import { useState, useEffect } from "react";
// import { createClient } from "@supabase/supabase-js";
// import { ThemeSupa } from "@supabase/auth-ui-shared";
// import Home from "./home";
// import { Auth as SupabaseAuth } from "@supabase/auth-ui-react";

// export const supabase = createClient(
//   "https://nfesfcsnoytbimpsfpbl.supabase.co",
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mZXNmY3Nub3l0YmltcHNmcGJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIyMjk1MTMsImV4cCI6MjA2NzgwNTUxM30.wG5uhsU9t6m_HTJ3bOLIT5MKUDR8icw-eivtNen1DZQ"
// );

// function Auth() {
//   const [session, setSession] = useState(null);

//   useEffect(() => {
//     supabase.auth.getSession().then(({ data: { session } }) => {
//       setSession(session);
//     });

//     const {
//       data: { subscription },
//     } = supabase.auth.onAuthStateChange((_event, session) => {
//       setSession(session);
//     });

//     return () => subscription.unsubscribe();
//   }, []);

//   return !session ? (
//     <SupabaseAuth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />
//   ) : (
//     <Home />
//   );
// }

// export default Auth;

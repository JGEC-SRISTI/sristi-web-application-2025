// // import axios from "axios";
// import { supabase } from "./supabase/client";

// export const signinWithGoogle = async () => {
//     const { data, error } = await supabase.auth.signInWithOAuth({
//         provider: "google",
//         options: {
//             redirectTo: `${window.location.origin}/auth/callback`
//         }
//     });

//     if (error) {
//         console.error("Error during Google sign-in:", error.message);
//         throw new Error("Failed to sign in with Google");
//     } else {
//         console.log("Google sign-in initiated, redirecting to:", data.url);
//         console.log("data:", data);
//     }

//     return data;
// }

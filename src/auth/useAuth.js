import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}


{/*Created an easy way to:

login

logout

check if authenticated

Analogy

useAuth() is your keyring.

Instead of remembering where the keys are stored:

You just reach into your pocket and use them */}
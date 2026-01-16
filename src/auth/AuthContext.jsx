//This is the central checklist. Checks if the person is allowed in and if he is currently logged in.

import { createContext, useEffect, useMemo, useState } from "react";
import { clearToken, getToken, isTokenExpired, setToken } from "../utils/token";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [token, setTokenState] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // On app load: read token, verify, set state
  useEffect(() => {
    const saved = getToken();
    if (!saved) {
      setTokenState(null);
      setIsAuthenticated(false); 
      return;
    }

    if (isTokenExpired(saved)) {
      clearToken();
      setTokenState(null);
      setIsAuthenticated(false);
      return;
    }

    setTokenState(saved);
    setIsAuthenticated(true);
  }, []);

  // When user logs in, Token is saved, App instantly knows the user is authenticated
  function login(tokenFromBackend) {
    setToken(tokenFromBackend);
    setTokenState(tokenFromBackend);
    setIsAuthenticated(true);
  }

  //When a user logs out, token is removed, user is kicked out of all protected pages.
  function logout() {
    clearToken();
    setTokenState(null);
    setIsAuthenticated(false);
  }

  const value = useMemo(
    () => ({ token, isAuthenticated, login, logout }),
    [token, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>; //wraps the app and makes authentication state and functions available everywhere.
}

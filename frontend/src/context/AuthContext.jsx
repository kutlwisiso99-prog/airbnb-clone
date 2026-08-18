import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import api from "../services/Api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // LOGIN
  // =========================

 const login = async (email, password) => {
  const response = await api.post(
    "/users/login",
    {
      email,
      password,
    }
  );

  localStorage.setItem(
    "token",
    response.data.token
  );

  // The API returns the user fields and token at the top level. Support a
  // nested `user` too, should the API be changed later.
  const loggedInUser = response.data.user || response.data;
  setUser(loggedInUser);

  return loggedInUser;
};

  // =========================
  // LOGOUT
  // =========================

  const logout = () => {
    localStorage.removeItem("token");

    delete api.defaults.headers.common
      .Authorization;

    setUser(null);
  };

  const updateUser = (updates) => {
    setUser((currentUser) =>
      currentUser ? { ...currentUser, ...updates } : currentUser
    );
  };

  // =========================
  // LOAD USER
  // =========================

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      const token =
        localStorage.getItem("token");

      if (!token) {
        if (!cancelled) {
          setLoading(false);
        }

        return;
      }

      try {
        api.defaults.headers.common.Authorization =
          `Bearer ${token}`;

        const response = await api.get(
          "/users/profile"
        );

        if (!cancelled) {
          setUser(response.data);
        }
      } catch (error) {
        console.error(
          "Failed to load user:",
          error
        );

        localStorage.removeItem(
          "token"
        );

        delete api.defaults.headers
          .common.Authorization;

        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        updateUser,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () =>
  useContext(AuthContext);

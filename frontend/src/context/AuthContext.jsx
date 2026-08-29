import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  getCurrentProfile,
  loginAccount,
  registerAccount
} from "../api/authApi.js";

import {
  clearAuthStorage,
  getStoredToken,
  getStoredUser,
  storeToken,
  storeUser
} from "../utils/storage.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    getStoredUser()
  );

  const [token, setToken] = useState(
    getStoredToken()
  );

  const [authLoading, setAuthLoading] =
    useState(true);

  useEffect(() => {
    async function restoreSession() {
      if (!token) {
        setUser(null);
        setAuthLoading(false);
        return;
      }

      try {
        const currentUser =
          await getCurrentProfile();

        setUser(currentUser);
        storeUser(currentUser);
      } catch {
        clearAuthStorage();
        setToken(null);
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    }

    restoreSession();
  }, [token]);

  async function register(formData) {
    const result = await registerAccount(
      formData
    );

    return result.user;
  }

  async function login(formData) {
    const result = await loginAccount(
      formData
    );

    storeToken(result.token);
    storeUser(result.user);

    setToken(result.token);
    setUser(result.user);

    return result.user;
  }

  function logout() {
    clearAuthStorage();
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      token,
      authLoading,
      isAuthenticated: Boolean(
        token && user
      ),
      isAdmin: user?.role === "ADMIN",
      register,
      login,
      logout
    }),
    [user, token, authLoading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
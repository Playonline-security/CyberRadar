import {
  createContext,
  useContext,
  useCallback,
  useState,
  type ReactNode,
} from "react";
import type { AuthUser } from "@/types";

const STORAGE_KEY = "cyberradar_demo_session";
const DEMO_USER: AuthUser = {
  nombre: "Usuario Demo",
  email: "demo@cyberradar.edu.co",
  rol: "usuario",
};
const DEMO_PASSWORD = "Demo1234";

type AuthContextType = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (user: {
    nombre: string;
    email: string;
    password: string;
  }) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const storedUser = (() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
  })();

  const [user, setUser] = useState<AuthUser | null>(storedUser);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const login = useCallback(
    async (email: string, password: string) => {
      setIsLoading(true);
      // Simulación de red
      await new Promise((r) => setTimeout(r, 700));
      if (email === DEMO_USER.email && password === DEMO_PASSWORD) {
        setUser(DEMO_USER);
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_USER));
        setIsLoading(false);
        return true;
      }
      setIsLoading(false);
      return false;
    },
    [],
  );

  const register = useCallback(
    async ({ nombre, email }: { nombre: string; email: string; password: string }) => {
      setIsLoading(true);
      await new Promise((r) => setTimeout(r, 700));
      // Simulación: registro exitoso, crea sesión de invitado
      const guestUser: AuthUser = { nombre, email, rol: "usuario" };
      setUser(guestUser);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(guestUser));
      setIsLoading(false);
      return true;
    },
    [],
  );

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

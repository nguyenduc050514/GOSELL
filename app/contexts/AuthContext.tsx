"use client";
import {
   createContext,
   useContext,
   useState,
   useEffect,
   ReactNode,
} from "react";

interface User {
   id: number;
   username: string;
   email: string;
   name: {
      firstname: string;
      lastname: string;
   };
}

interface AuthContextType {
   isLoggedIn: boolean;
   user: User | null;
   loading: boolean;
   login: (username: string, rememberMe: boolean) => void;
   logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: { children: ReactNode }) {
   const [isLoggedIn, setIsLoggedIn] = useState(false);
   const [user, setUser] = useState<User | null>(null);
   const [loading, setLoading] = useState(true);
   useEffect(() => {
      checkAuthStatus();
   }, []);

   const checkAuthStatus = () => {
      try {
         const token =
            localStorage.getItem("authToken") ||
            sessionStorage.getItem("authToken");
         const username =
            localStorage.getItem("username") ||
            sessionStorage.getItem("username");

         if (token && username) {
            const userData: User = {
               id: 1,
               username: username,
               email: `${username}@example.com`,
               name: {
                  firstname:
                     username === "nguyenvanduc"
                        ? "Nguyễn Văn"
                        : username.split("_")[0] || username,
                  lastname:
                     username === "nguyenvanduc"
                        ? "Đức"
                        : username.split("_")[1] || "",
               },
            };

            setUser(userData);
            setIsLoggedIn(true);
         }
      } catch (error) {
         console.error("Error checking auth:", error);
      } finally {
         setLoading(false);
      }
   };

   const login = (username: string, rememberMe: boolean) => {
      const fakeToken = `fake-token-${Date.now()}`;
      if (rememberMe) {
         localStorage.setItem("authToken", fakeToken);
         localStorage.setItem("username", username);
      } else {
         sessionStorage.setItem("authToken", fakeToken);
         sessionStorage.setItem("username", username);
      }
      const userData: User = {
         id: 1,
         username: username,
         email: `${username}@example.com`,
         name: {
            firstname:
               username === "nguyenvanduc"
                  ? "Nguyễn Văn"
                  : username.split("_")[0] || username,
            lastname:
               username === "nguyenvanduc"
                  ? "Đức"
                  : username.split("_")[1] || "",
         },
      };
      setUser(userData);
      setIsLoggedIn(true);
   };

   const logout = () => {
      localStorage.removeItem("authToken");
      localStorage.removeItem("username");
      sessionStorage.removeItem("authToken");
      sessionStorage.removeItem("username");

      setIsLoggedIn(false);
      setUser(null);
   };

   return (
      <AuthContext.Provider
         value={{ isLoggedIn, user, loading, login, logout }}
      >
         {children}
      </AuthContext.Provider>
   );
}

export function useAuth() {
   const context = useContext(AuthContext);
   if (context === undefined) {
      throw new Error("useAuth phải được sử dụng trong AuthProvider");
   }
   return context;
}

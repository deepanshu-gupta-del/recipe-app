"use client";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // check and set the user state value
  const checkUser = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(
          `Failed to fetch user: ${response.status} ${response.statusText}`
        );
      }
      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      console.error("Error checking user:", error.message);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkUser();
  }, []);

  // refresh access token - update user
  const refreshAccessToken = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/refresh-token`,
        {
          method: "POST",
          credentials: "include",
          headers: { Accept: "application/json" },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to refresh access token");
      }
      const data = await response.json();
      setUser(data.user);
      return true;
    } catch (error) {
      console.error("Refresh token error", error.message);
      setUser(null);
      return false;
    }
  };

  // login and udpate user
  // const login = async (email, password) => {
  //   try {
  //     const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Accept: "application/json",
  //       },
  //       credentials: "include",
  //       body: JSON.stringify({ email, password }),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(
  //         JSON.stringify(data.errors || { general: "Login failed" })
  //       );
  //     }

  //     setUser(data.user);
  //     console.log("user from the authcontext login fn", user);

  //     // router.push("/");
  //   } catch (error) {
  //     throw JSON.parse(error.message);
  //   }
  // };

  const login = async (email, password) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(
          JSON.stringify(data.errors || { general: "Login failed" })
        );
      }
      const data = await response.json();
      setUser(data.user); // Update user state
      return true;
    } catch (error) {
      throw JSON.parse(error.message);
    }
  };

  // logout - and update user
  const logout = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/logout`,
        {
          method: "POST",
          credentials: "include",
          headers: { Accept: "application/json" },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to logout");
      }
      setUser(null);
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, checkUser, refreshAccessToken, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthProvider;

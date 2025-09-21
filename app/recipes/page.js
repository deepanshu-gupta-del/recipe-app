"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import styles from "../../styles/Recipes.module.css";

export default function Recipes() {
  const router = useRouter();
  const { user, isLoading: authLoading, refreshAccessToken } = useAuth();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setError("Please login to view recipes");
      router.push("/login");
      return;
    }

    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/recipes`,
          {
            method: "GET",
            credentials: "include",
            headers: { Accept: "application/json" },
          }
        );

        // if unauthorized -- reroute
        if (response.status === 401) {
          // in-case access-token is expired(happens after 15mins) - refresh to get a new access token
          const refreshed = await refreshAccessToken();

          if (!refreshed) {
            setError("Please login to view recipes");
            router.push("/login");
            return;
          }

          // retry after refreshing token
          const retryResponse = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/recipes`,
            {
              method: "GET",
              credentials: "include",
              headers: { Accept: "application/json" },
            }
          );

          if (!retryResponse.ok) {
            throw new Error("Failed to fetch recipes");
          }

          const { data } = await retryResponse.json();
          setProducts(data.products || []);
        } else if (!response.ok) {
          throw new Error("Failed to fetch recipes from the server");
        } else {
          const { data } = await response.json();
          setProducts(data.products || []);
        }
      } catch (error) {
        console.error("Error:", error.message);
        setError("Please log in to view recipes.");
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [user, authLoading, router, refreshAccessToken]);

  if (authLoading || isLoading) return <div>Loading...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.recipesContainer}>
      <h2>Recipes</h2>
      {error && <p className={styles.error}>{error}</p>}
      <ul className={styles.recipeList}>
        {products.map((product) => (
          <li key={product.id} className={styles.recipeItem}>
            <img src={product.thumbnail} alt={product.title} />
            <h3>{product.title}</h3>
          </li>
        ))}
      </ul>
    </div>
  );
}

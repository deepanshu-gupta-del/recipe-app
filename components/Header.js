"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import styles from "../styles/Header.module.css";

export default function Header() {
  const router = useRouter();
  const { user, logout, isLoading } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  if (isLoading) {
    return null; // or a loading placeholder
  }

  return (
    <header className={styles.header}>
      <h1>
        <Link href="/">Recipe App</Link>
      </h1>
      <nav>
        <Link href="/" className={styles.link}>
          Home
        </Link>
        <Link href="/recipes" className={styles.link}>
          Recipes
        </Link>
        {user ? (
          <button onClick={handleLogout} className={styles.button}>
            Logout
          </button>
        ) : (
          <>
            <Link href="/login" className={styles.link}>
              Login
            </Link>
            <Link href="/signup" className={styles.link}>
              Sign-up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

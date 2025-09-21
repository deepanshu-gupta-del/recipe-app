import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div>
      <div className={styles.banner}>
        <img
          src="https://images.unsplash.com/photo-1513106580091-1d82408b8cd6"
          alt="Recipe Banner"
        />
        <div className={styles.bannerText}>
          <h2>Discover Delicious Recipes</h2>
          <a href="/recipes" className={styles.bannerButton}>
            Check Recipes
          </a>
        </div>
      </div>
    </div>
  );
}

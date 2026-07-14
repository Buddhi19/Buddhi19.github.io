import Hero from '../sections/Hero/Hero';
import News from '../sections/News/News';
import styles from './Home.module.css';

function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <Hero compact embedded />
        <div className={styles.divider} aria-hidden="true" />
        <News compact embedded />
      </section>
    </main>
  );
}

export default Home;

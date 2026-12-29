import styles from './HeroStyles.module.css';
import heroImg from '../../assets/dp.jpeg';
import twitterIcon from '../../assets/twitter-light.svg';
import githubIcon from '../../assets/github-light.svg';
import linkedinIcon from '../../assets/linkedin-light.svg';

function Hero({ compact = false, embedded = false }) {
  return (
    <section
      id="hero"
      className={[
        styles.container,
        compact && styles.compact,
        embedded && styles.embedded,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className={`${styles.portrait} reveal`}>
        <img src={heroImg} className={styles.hero} alt="Profile picture of Buddhi Wijenayake" />
      </div>
      <div className={`${styles.info} reveal`} style={{ '--i': 1 }}>
        <h1>
          Buddhi
          Wijenayake
        </h1>
        <div className={styles.socials}>
          <a href="https://twitter.com/Buddhi1100" target="_blank" rel="noreferrer">
            <img src={twitterIcon} alt="Twitter icon" />
          </a>
          <a href="https://github.com/Buddhi19" target="_blank" rel="noreferrer">
            <img src={githubIcon} alt="GitHub icon" />
          </a>
          <a href="https://www.linkedin.com/in/buddhi-wijenayake-696707321/" target="_blank" rel="noreferrer">
            <img src={linkedinIcon} alt="LinkedIn icon" />
          </a>
          <a href="https://scholar.google.com/citations?user=HDFMos8AAAAJ&hl=en" target="_blank" rel="noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Scholar_logo.svg"
              alt="Google Scholar icon"
              style={{ width: '24px', height: '24px' }}
            />
          </a>
          <a href="https://www.youtube.com/channel/UC0hLpWIMpegCzoTwPbYtQ6g" target="_blank" rel="noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png"
              alt="YouTube icon"
              style={{ width: '28px', height: '24px' }}
            />
          </a>
        </div>
        <p className={styles.description}>
          I am a Ph.D. student in Electrical and Computer Engineering at VIU Lab,{' '}
          <a href="https://www.jhu.edu/" target="_blank" rel="noreferrer">
            Johns Hopkins University
          </a>
          , advised by{' '}
          <a href="https://scholar.google.com/citations?user=AkEXTbIAAAAJ&hl=en" target="_blank" rel="noreferrer">
            Prof. Vishal Patel
          </a>
          . I completed my
          BSc (Hons) in Electrical and Electronic Engineering at the{' '}
          <a href="https://www.pdn.ac.lk/" target="_blank" rel="noreferrer">
            University of Peradeniya
          </a>
          , Sri Lanka, supervised by{' '}
          <a href="https://scholar.google.com/citations?user=6_XOJbsAAAAJ&hl=en" target="_blank" rel="noreferrer">
            Prof. Roshan Godaliyadda
          </a>
          .
        </p>
        <p className={styles.description}>
          My research interests include Computer Vision, Remote Sensing, Signal Processing, and Deep Learning, with a focus on data-driven approaches for real-world applications.
        </p>
      </div>
    </section>
  );
}

export default Hero;

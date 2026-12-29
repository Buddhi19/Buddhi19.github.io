import { Link } from 'react-router-dom';
import styles from './EducationStyles.module.css';
import jhuLogo from '../../assets/jhu_logo.png';
import uopLogo from '../../assets/uop_logo.png';
import sylvestersLogo from '../../assets/sylvesters.png';

const OTHER_EDUCATION = [
  {
    title: 'G. C. E. Advanced Level Examination',
    subtitle: '3 Distinction (A) passes for Combined Mathematics, Physics, and Chemistry',
    meta: 'Aug 2019 | Kandy, Sri Lanka',
    points: [
      'Top 0.8% in Kandy District and Top 0.5% in Sri Lanka out of 19,000+ candidates.',
      'Z-Score: 2.6473',
    ],
    link: {
      label: 'Result Sheet',
      href: 'https://drive.google.com/file/d/1wqfz-mxoUZj8fVRHnaHMstwfTZuoYyUw/view?usp=drive_link',
    },
  },
  {
    title: 'G. C. E. Ordinary Level Examination',
    subtitle: '9 Distinction (A) passes',
    meta: 'Dec 2016 | Kandy, Sri Lanka',
    points: ['Achieved 9 Distinction (A) passes across all subjects.'],
    link: {
      label: 'Result Sheet',
      href: 'https://drive.google.com/file/d/1RnqIvzoIhKRyp6ZvdX33z6jo7kcPTqOc/view?usp=drive_link',
    },
  },
];

function Education() {
  return (
    <section id="education" className={styles.container}>
      <h1 className="sectionTitle">Education</h1>

      <div className={styles.grid}>
        <article className={`${styles.card} reveal`}>
          <div className={styles.identity}>
            <img
              src={jhuLogo}
              alt="Johns Hopkins University shield"
              className={styles.logo}
            />

            <div className={styles.identityText}>
              <p className={styles.eyebrow}>2026 - Present</p>
              <h2 className={styles.title}>Johns Hopkins University, USA</h2>
              <p className={styles.degreeLine}>
                PhD Student
              </p>
              <p className={styles.supportingLine}>
                Electrical and Computer Engineering
              </p>
            </div>
          </div>

          <ul className={styles.bullets}>
            <li>
              Vision and Image Understanding (VIU) Lab, advised by Prof. Vishal M. Patel
            </li>
            <li>Research interests: Computer Vision and Deep Learning</li>
          </ul>
        </article>

        <article className={`${styles.card} reveal`} style={{ '--i': 1 }}>
          <div className={styles.identity}>
            <img
              src={uopLogo}
              alt="University of Peradeniya logo"
              className={styles.logo}
            />

            <div className={styles.identityText}>
              <p className={styles.eyebrow}>2021 - 2025</p>
              <h2 className={styles.title}>University of Peradeniya, Sri Lanka</h2>
              <p className={styles.degreeLine}>
                Bachelor of Science of Engineering Honours
              </p>
              <p className={styles.supportingLine}>
                Specialized in Electrical and Electronic Engineering
              </p>
            </div>
          </div>

          <ul className={styles.bullets}>
            <li>First Class Honours</li>
            <li>GPA: 3.85/4.00</li>
            <li>
              Supervisors: Prof. Roshan Godaliyadda, Prof. Parakrama Ekanayake, and Prof. Vijitha Herath
            </li>
          </ul>

          <Link className={styles.link} to="/academic-record">
            View Academic Record
          </Link>
        </article>

        <article className={`${styles.card} reveal`} style={{ '--i': 2 }}>
          <div className={styles.identity}>
            <img
              src={sylvestersLogo}
              alt="St. Sylvester's College crest"
              className={`${styles.logo} ${styles.schoolLogo}`}
            />

            <div className={styles.identityText}>
              <p className={styles.eyebrow}>2013 - 2019</p>
              <h2 className={styles.title}>St. Sylvester&apos;s College, Kandy</h2>
              <p className={styles.supportingLine}>Advanced Level and Ordinary Level academic milestones</p>
            </div>
          </div>

          <div className={styles.milestoneList}>
            {OTHER_EDUCATION.map((item) => (
              <section key={item.title} className={styles.milestone}>
                <div className={styles.milestoneHeader}>
                  <div>
                    <h3 className={styles.milestoneTitle}>{item.title}</h3>
                    <p className={styles.milestoneSubtitle}>{item.subtitle}</p>
                  </div>
                  <p className={styles.milestoneMeta}>{item.meta}</p>
                </div>

                <ul className={styles.bullets}>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <a
                  className={styles.link}
                  href={item.link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.link.label}
                </a>
              </section>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export default Education;

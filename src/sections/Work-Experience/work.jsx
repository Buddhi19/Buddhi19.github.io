import styles from './workstyles.module.css';
import marcLogo from '../../assets/marc.png';
import uopLogo from '../../assets/uop_logo.png';
import swartupLogo from '../../assets/swartup.png';
import vegaLogo from '../../assets/vega.png';

const EXPERIENCES = [
  {
    role: 'Research Assistant',
    company: 'Multidisciplinary AI Research Centre, University of Peradeniya',
    location: 'Peradeniya, Sri Lanka',
    date: 'Nov 2025 - May 2026',
    logo: marcLogo,
    logoAlt: 'MARC logo',
    details: [
      'Working on hallucination mechanisms in large language models.',
      'Working on remote sensing imagery and semantic change detection.',
      'Supervisors: Prof. Parakrama Ekanayake, Prof. Roshan Godaliyadda, and Prof. Ranga Kalugampitiya.',
    ],
  },
  {
    role: 'Teaching Assistant',
    company: 'Department of Electrical and Electronic Engineering, University of Peradeniya',
    location: 'Peradeniya, Sri Lanka',
    date: 'Aug 2025 - Nov 2025',
    logo: uopLogo,
    logoAlt: 'University of Peradeniya logo',
    details: [
      'Designed and evaluated lab sessions, tutorials, and quizzes for Artificial Intelligence, Machine Learning, and Embedded Systems.',
    ],
  },
  {
    role: 'Volunteer Teaching Assistant',
    company: 'Department of Computer Engineering, University of Peradeniya',
    location: 'Peradeniya, Sri Lanka',
    date: 'Mar 2024 - Jul 2024',
    logo: uopLogo,
    logoAlt: 'University of Peradeniya logo',
    details: [
      'Designed and evaluated lab sessions in Introduction to Programming and Networking for Electrical Engineering (CO: 253).',
    ],
  },
  {
    role: 'Embedded System Engineer - Intern',
    company: 'SwartUp (PVT) Limited',
    location: 'Remote',
    date: 'Jul 2024 - Nov 2024',
    logo: swartupLogo,
    logoAlt: 'SwartUp logo',
    details: [
      'Developed software for a Smart Home system using the Zephyr RTOS.',
      'Designed and implemented both hardware and embedded software for a Smart City sensor node.',
    ],
  },
  {
    role: 'Electronic Engineer - Intern',
    company: 'Vega Innovations (PVT) Limited',
    location: 'Colombo, Sri Lanka',
    date: 'Jul 2023 - Oct 2023',
    logo: vegaLogo,
    logoAlt: 'Vega Innovations logo',
    details: [
      'Designed and developed a custom meter for measuring electrical conductivity and pH levels, including hardware design and embedded software development.',
    ],
  },
];

function ExperienceCard({ exp, index }) {
  return (
    <article className={`${styles.card} reveal`} style={{ '--i': index }}>
      <div className={styles.identity}>
        {exp.logo ? (
          <img src={exp.logo} alt={exp.logoAlt} className={styles.logo} />
        ) : (
          <div className={styles.logoFallback} aria-hidden="true">
            {exp.company.charAt(0)}
          </div>
        )}

        <div className={styles.identityText}>
          <div className={styles.topRow}>
            <p className={styles.date}>{exp.date}</p>
            {exp.location ? <p className={styles.location}>{exp.location}</p> : null}
          </div>
          <h2 className={styles.role}>{exp.role}</h2>
          <p className={styles.company}>{exp.company}</p>
        </div>
      </div>

      <ul className={styles.details}>
        {exp.details.map((detail) => (
          <li key={`${exp.role}-${detail}`}>{detail}</li>
        ))}
      </ul>
    </article>
  );
}

function Work() {
  return (
    <section id="work" className={styles.container}>
      <h1 className="sectionTitle">Experience</h1>

      <div className={styles.list}>
        {EXPERIENCES.map((exp, idx) => (
          <ExperienceCard key={`${exp.role}-${exp.date}`} exp={exp} index={idx} />
        ))}
      </div>
    </section>
  );
}

export default Work;

import styles from './AwardsStyles.module.css';

const AWARDS = [
  {
    title: 'IEEEXtreme 18.0',
    date: 'Oct 2024',
    details: 'Ranked 1st in Sri Lanka, 66th Globally (Team Insomniacs)',
  },
  {
    title: 'IEEEXtreme 17.0',
    date: 'Oct 2023',
    details: 'Ranked 1st in Sri Lanka, 65th Globally (Team Insomniacs)',
  },
  {
    title: 'Manamperi Merit Award',
    date: 'Nov 2025',
    details: 'Best undergraduate research engineering project at a Sri Lankan faculty of engineering.',
  },
  {
    title: 'Prof. W.P. Jayasekara Prize',
    date: 'Nov 2025',
    details: 'Best undergraduate research project, Dept. of Electrical & Electronic Engineering.',
  },
  {
    title: 'Hong Kong International Mathematical Olympiad (HKIMO)',
    date: 'Jun 2019',
    details: 'Heat Round, Silver Medal',
  },
  {
    title: 'Sri Lanka Mathematics Olympiad (SLMO)',
    date: '2019',
    details: 'Bronze Medal',
  },
  {
    title: 'Chemistry Olympiad Sri Lanka (COSL)',
    date: 'May 2019',
    details: 'Merit Award, Ranked 4th in Sri Lanka',
  },
  {
    title: 'Chemistry Olympiad Sri Lanka (COSL)',
    date: 'Feb 2020',
    details: 'Finalist',
  },
  {
    title: 'Sri Lankan Physics Olympiad (SLPhO)',
    date: 'Nov 2019',
    details: 'Bronze Medal',
  },
  {
    title: 'Sri Lankan Astronomy and Astrophysics Olympiad (SLAAO)',
    date: 'Nov 2018',
    details: 'Merit Award',
  },
  {
    title: 'IEEE Electronic Design Competition',
    date: 'Sep 2023',
    details: 'Ranked 3rd in Sri Lanka',
  },
  {
    title: 'IESL ROBOGAMES',
    date: 'Dec 2022',
    details: '1st Runners-Up (University Category)',
  },
  {
    title: 'Sri Lanka Robotics Challenge',
    date: 'Mar 2023',
    details: 'University Category Finalist',
  },
  {
    title: 'RealHack 5.0',
    date: 'Apr 2024',
    details: '2nd Runners-Up',
  },
  {
    title: 'Coders 11.0',
    date: 'Oct 2024',
    details: 'Overall Champions (Team Insomniacs)',
  },
  {
    title: 'Coders 10.0',
    date: 'Oct 2024',
    details: 'Second Runners-Up (Team Insomniacs)',
  },
  {
    title: 'CYPHER 2.0',
    date: 'Mar 2024',
    details: '2nd Runners-Up',
  },
  {
    title: 'MoraXtreme 2023',
    date: 'Oct 2023',
    details: 'Overall Champions (Team Insomniacs)',
  },
];

function Awards() {
  return (
    <section id="awards" className={styles.container}>
      <h1 className="sectionTitle">Honors &amp; Awards</h1>

      <ul className={styles.awardList}>
        {AWARDS.map((item, idx) => (
          <li key={`${item.title}-${item.date}`} className={`${styles.awardItem} reveal`} style={{ '--i': idx }}>
            <div className={styles.awardTop}>
              <h3 className={styles.title}>{item.title}</h3>
              <span className={styles.date}>{item.date}</span>
            </div>
            {item.details ? <p className={styles.details}>{item.details}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Awards;

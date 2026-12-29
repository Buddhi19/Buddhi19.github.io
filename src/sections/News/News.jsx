import styles from './NewsStyles.module.css';

const NEWS = [
  {
    id: '2026-08-fellowship',
    date: '2026-08-01', // only used for ordering
    title: 'Awarded the Kai Pan and Li Wang Fellowship for the 2026–2027 academic year 🎉',
    tag: 'Award',
  },
  {
    id: '2026-05-igarss',
    date: '2026-05-01',
    title: 'Two papers accepted at IGARSS 2026 🎉',
    tag: 'Publication',
  },
  {
    id: '2026-04-jstars',
    date: '2026-04-15',
    title: 'Our journal paper Preprocessing Algorithm Leveraging Geometric Modeling for Scale Correction in Hyperspectral Images for Improved Unmixing Performance was accepted at IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (JSTARS) 🎉',
  },
  {
    id: '2026-02-jstars',
    date: '2026-02-06',
    title: 'Our journal paper Mamba-FCS was accepted at IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (JSTARS) 🎉',
    summary: '',
    tag: 'Publication',
    href: 'https://ieeexplore.ieee.org/abstract/document/11391528',
  },
  {
    id: '2025-11-RA',
    date: '2025-11-25',
    title: 'Started a new position as a Research Assistant',
    summary: 'Multidisciplinary AI Research Centre (MARC), Faculty of Engineering, University of Peradeniya.',
    tag: 'Position',
    href: '',
  },{
    id: '2025-11-manamperi',
    date: '2025-11-15',
    title: 'Won the Manamperi Merit Award for Best undergraduate research engineering project carried out at a faculty of engineering in a Sri Lankan university 🎉',
    summary: 'Our final year project titled “Satellite Image based Remote Sensing Change Detection and Landscape Mapping” has been selected as the First Runner-up of the Manamperi Award 2025 (Group Category).',
    tag: 'Award',
    href: '',
  },
  {
    id: '2025-08-jayasekara',
    date: '2025-08-01',
    title: 'Won the Prof. W.P. Jayasekara Prize for Best undergraduate research project in the Department of Electrical and Electronic Engineering, University of Peradeniya 🎉',
    tag: 'Award',
  },
];

const NEWS_BY_YEAR = Object.entries(
  NEWS.reduce((groups, item) => {
    const year = item.date.slice(0, 4);
    if (!groups[year]) groups[year] = [];
    groups[year].push(item);
    return groups;
  }, {}),
)
  .map(([year, items]) => [
    year,
    [...items].sort((a, b) => b.date.localeCompare(a.date)),
  ])
  .sort((a, b) => b[0].localeCompare(a[0]));

function NewsItem({ item, compact = false }) {
  return (
    <li className={styles.item}>
      <article
        className={[styles.card, compact && styles.compactCard].filter(Boolean).join(' ')}
        aria-labelledby={`${item.id}-title`}
      >
        <div className={styles.titleRow}>
          <h3 id={`${item.id}-title`} className={styles.title}>
            {item.href ? (
              <a className={styles.titleLink} href={item.href} target="_blank" rel="noreferrer">
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h3>
          {!compact && item.tag ? <span className={styles.inlineTag}>{item.tag}</span> : null}
        </div>
        {!compact && item.summary ? <p className={styles.desc}>{item.summary}</p> : null}
      </article>
    </li>
  );
}

function News({ compact = false, embedded = false }) {
  return (
    <section
      id="news"
      className={[
        styles.container,
        compact && styles.compact,
        embedded && styles.embedded,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <h1 className={compact ? `${styles.compactTitle} sectionTitle` : 'sectionTitle'}>News</h1>
      {NEWS_BY_YEAR.map(([year, items], idx) => (
        <div key={year} className={`${styles.yearGroup} reveal`} style={{ '--i': idx + 2 }}>
          <h2 className={styles.yearTitle}>{year}</h2>
          <ul className={styles.newsList}>
            {items.map((n) => (
              <NewsItem key={n.id} item={n} compact={compact} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default News;

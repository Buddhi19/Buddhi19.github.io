import styles from './PublicationsStyles.module.css';
import mambaFcs1 from '../../assets/publications/mamba-fcs-1.webp';
import mambaFcs2 from '../../assets/publications/mamba-fcs-2.webp';
import mambaFcs3 from '../../assets/publications/mamba-fcs-3.webp';
import scaleCorrection1 from '../../assets/publications/scale-correction-1.webp';
import scaleCorrection2 from '../../assets/publications/scale-correction-2.webp';
import scaleCorrection3 from '../../assets/publications/scale-correction-3.webp';
import longTail1 from '../../assets/publications/long-tail-1.webp';
import longTail2 from '../../assets/publications/long-tail-2.webp';
import longTail3 from '../../assets/publications/long-tail-3.webp';
import scannet1 from '../../assets/publications/enhanced-scannet-1.webp';
import scannet2 from '../../assets/publications/enhanced-scannet-2.webp';
import scannet3 from '../../assets/publications/enhanced-scannet-3.webp';
import precisionFusion1 from '../../assets/publications/precision-fusion-1.webp';
import precisionFusion2 from '../../assets/publications/precision-fusion-2.webp';
import precisionFusion3 from '../../assets/publications/precision-fusion-3.webp';
import popstat1 from '../../assets/publications/popstat-covid19-1.webp';
import popstat2 from '../../assets/publications/popstat-covid19-2.webp';
import popstat3 from '../../assets/publications/popstat-covid19-3.webp';

const GROUPS = [
  {
    id: 'peer-reviewed-journals',
    title: 'Journals',
    items: [
      {
        code: 'J.1',
        title:
          'Mamba-FCS: Joint Spatio-Frequency Feature Fusion, Change-Guided Attention, and SeK Loss for Enhanced Semantic Change Detection in Remote Sensing',
        authors:
          'Buddhi Wijenayake, Athulya Ratnayake, Praveen Sumanasekara, Roshan Godaliyadda, Parakrama Ekanayake, Vijitha Herath, Nichula Wasalathilaka',
        href: 'https://doi.org/10.1109/JSTARS.2026.3663066',
        venue: 'IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (JSTARS), 2026.',
        projectPage: 'https://buddhi19.github.io/MambaFCS/',
        repo: 'https://github.com/Buddhi19/MambaFCS',
        images: [
          { src: mambaFcs1, alt: 'Mamba-FCS encoder-decoder architecture' },
          { src: mambaFcs2, alt: 'Semantic change maps from Mamba-FCS compared with other methods' },
          { src: mambaFcs3, alt: 'Semantic change maps on the Landsat dataset compared with other methods' },
        ],
      },
      {
        code: 'J.2',
        title:
          'Preprocessing Algorithm Leveraging Geometric Modeling for Scale Correction in Hyperspectral Images for Improved Unmixing Performance',
        authors:
          'Praveen Sumanasekara, Athulya Ratnayake, Buddhi Wijenayake, Keshawa Rathnayake, Roshan Godaliyadda, Vijitha Herath, Parakrama Ekanayake',
        href: 'https://doi.org/10.1109/JSTARS.2026.3687834',
        venue: 'IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (JSTARS), 2026.',
        repo: 'https://github.com/DMUPraveen/Perspecitve_Transform',
        images: [
          { src: scaleCorrection1, alt: 'Overview of the scale correction preprocessing algorithm' },
          { src: scaleCorrection2, alt: 'Effect of pixel scaling on predicted endmember signatures' },
          { src: scaleCorrection3, alt: 'Abundance maps from unmixing methods before and after scale correction' },
        ],
      },
    ],
  },
  // {
  //   id: 'journals-under-review',
  //   title: 'Journals Under Review',
  //   items: [
  //     {
  //       code: 'J.2',
  //       title:
  //         'Devising PoPStat: A Metric to Assess Mortality Dynamics within Demographic Transition',
  //       authors:
  //         'Tharaka Fonseka, Buddhi Wijenayake, Athulya Ratnayake, Inosha Alwis, Supun Manathunge, Roshan Godaliyadda, Vijitha Herath, Parakrama Ekanayake, Isuru Pamuditha, Samath Dharmaratne',
  //       href: 'https://doi.org/10.48550/arXiv.2505.04199',
  //       doi: '10.48550/arXiv.2501.11514',
  //       venue: 'IEEE Transactions on Computational Social Systems.',
  //     },
  //   ],
  // },
  {
    id: 'international-conferences',
    title: 'Conferences',
    items: [
      {
        code: 'C.1',
        title:
          'Mitigating Long-Tail Bias via Prompt-Controlled Diffusion Augmentation',
        authors:
          'Buddhi Wijenayake, Nichula Wasalathilake, Roshan Godaliyadda, Vijitha Herath, Parakrama Ekanayake, Vishal M. Patel',
        href: 'https://arxiv.org/abs/2602.04749',
        venue:
          'IEEE International Geoscience and Remote Sensing Symposium (IGARSS) 2026. Oral presentation.',
        projectPage: 'https://buddhi19.github.io/SyntheticGen/',
        repo: 'https://github.com/Buddhi19/SyntheticGen',
        images: [
          { src: longTail1, alt: 'Prompt-controlled diffusion inference pipeline' },
          { src: longTail2, alt: 'Synthetic satellite images and label maps generated from prompts' },
          { src: longTail3, alt: 'Training pipeline of the prompt-controlled image generator' },
        ],
      },
      {
        code: 'C.2',
        title:
          'Enhanced SCanNet with CBAM and Dice Loss for Semantic Change Detection',
        authors:
          'Athulya Ratnayake, Buddhi Wijenayake, Praveen Sumanasekara, Roshan Godaliyadda, Vijitha Herath, Parakrama Ekanayake',
        href: 'https://doi.org/10.1109/MERCon67903.2025.11217111',
        venue:
          'Proceedings of the Moratuwa Engineering Research Conference (MERCon), University of Moratuwa, Sri Lanka, Aug. 2025 (11th Int. Conf.).',
        repo: 'https://github.com/Buddhi19/Enhanced-SCanNet',
        images: [
          { src: scannet1, alt: 'Enhanced SCanNet architecture with CBAM' },
          { src: scannet2, alt: 'Semantic change maps from SCanNet and the enhanced model' },
          { src: scannet3, alt: 'Decoder block with channel and spatial attention' },
        ],
      },
      {
        code: 'C.3',
        title:
          'Precision Spatio-Temporal Feature Fusion for Robust Remote Sensing Change Detection',
        authors:
          'Buddhi Wijenayake, Athulya Ratnayake, Praveen Sumanasekara, Nichula Wasalathilaka, Mathivathanan Piratheepan, Roshan Godaliyadda, Mervyn Ekanayake, Vijitha Herath',
        href: 'https://doi.org/10.1109/ICIIS69028.2026.11450773',
        venue:
          'IEEE International Conference on Industrial and Information Systems (ICIIS) 2025.',
        repo: 'https://github.com/Buddhi19/MambaCD',
        images: [
          { src: precisionFusion1, alt: 'Siamese encoder-decoder change detection architecture' },
          { src: precisionFusion2, alt: 'Change detection results compared with ChangeMamba' },
          { src: precisionFusion3, alt: 'Building change detection results compared with ChangeMamba' },
        ],
      },
      {
        code: 'C.4',
        title:
          'PoPStat–COVID19: Leveraging Population Pyramids to Quantify Demographic Vulnerability to COVID-19',
        authors:
          'Buddhi Wijenayake, Athulya Ratnayake, Lelumi Edirisinghe, U. Wijeratne, Tharaka Fonseka, Roshan Godaliyadda, Samath Dharmaratne, Parakrama Ekanayake, Vijitha Herath, Inosha Alwis, Supun Manathunga',
        href: 'https://www.arxiv.org/abs/2509.14213',
        venue:
          'Proceedings of the International Conference on Advances in ICT for Emerging Regions (ICTer), Colombo, Sri Lanka, Nov. 2025 (25th Int. Conf.).',
        repo: 'https://github.com/Buddhi19/DevisingPoPStat',
        images: [
          { src: popstat1, alt: 'COVID-19 deaths against PoPDivergence with example population pyramids' },
          { src: popstat2, alt: 'COVID-19 deaths per million against median age' },
          { src: popstat3, alt: 'COVID-19 cases against PoPDivergence with example population pyramids' },
        ],
      },
    ],
  },
  // {
  //   id: 'poster-oral',
  //   title: 'Poster / Oral Presentations',
  //   items: [
  //     {
  //       code: 'P.1',
  //       title:
  //         'Demographic Insights into Disease Patterns: An Interactive Visualization Approach',
  //       href: 'https://drive.google.com/file/d/1rHKAKdGjCfFdifsxjlHLox9ilkpvdYqw/view?usp=drive_link',
  //       venue:
  //         'Peradeniya University International Research Symposium and Exposition (iPURSE) 2025, Sri Lanka. Oral presentation.',
  //     },
  //     {
  //       code: 'P.2',
  //       title: 'Machine Learning for Satellite Images',
  //       href: 'https://drive.google.com/file/d/1YiXygYd5npnFk1CR_ICfHXJzEuHkwamJ/view?usp=drive_link',
  //       venue:
  //         'Engineering Exhibition 2025 by the University of Peradeniya (EngEx 25), Faculty of Engineering, University of Peradeniya, Sept 23–27, 2025. Poster presentation.',
  //     },
  //     {
  //       code: 'P.3',
  //       title:
  //         'PoPStat–COVID19: Leveraging Population Pyramids to Quantify Demographic Vulnerability to COVID-19',
  //       href: 'https://www.arxiv.org/abs/2509.14213',
  //       venue:
  //         '25th International Conference on Advances in ICT for Emerging Regions, Colombo, Sri Lanka. Poster presentation.',
  //     },
  //   ],
  // },
];

function AuthorList({ authors }) {
  if (!authors) return null;
  const parts = authors.split(/(Buddhi Wijenayake)/g);
  return (
    <p className={styles.authors}>
      {parts.map((part, i) =>
        part === 'Buddhi Wijenayake' ? (
          <strong key={i} className={styles.you}>{part}</strong>
        ) : (
          part
        ),
      )}
    </p>
  );
}

// The figures cross-fade in CSS; see .figure in the stylesheet.
function PubFigure({ images }) {
  return (
    <div className={styles.figure}>
      {images.map((image) => (
        <img key={image.src} src={image.src} alt={image.alt} className={styles.figureImg} />
      ))}
    </div>
  );
}

function PubLinks({ item }) {
  const links = [
    { label: 'Project Page', href: item.projectPage },
    { label: 'Code', href: item.repo },
    { label: 'Paper', href: item.href },
  ].filter((link) => link.href);

  return (
    <div className={styles.links}>
      {links.map((link) => (
        <a
          key={link.label}
          className={styles.linkButton}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${link.label}: ${item.title}`}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function PubItem({ item, index }) {
  return (
    <li className={`${styles.pubItem} reveal`} style={{ '--i': index }}>
      <PubFigure images={item.images} />
      <div className={styles.content}>
        <span className={styles.code}>{item.code}</span>
        <a
          className={styles.title}
          href={item.href}
          target="_blank"
          rel="noreferrer"
        >
          {item.title}
        </a>
        <AuthorList authors={item.authors} />
        {item.venue && <p className={styles.meta}>{item.venue}</p>}
        <PubLinks item={item} />
      </div>
    </li>
  );
}

export default function Publications() {
  return (
    <section id="publications" className={styles.container}>
      <h1 className="sectionTitle">Publications</h1>
      {GROUPS.map((g) => (
        <div key={g.id} className={styles.group}>
          <h2 className={styles.groupTitle}>{g.title}</h2>
          <ol className={styles.pubList}>
            {g.items.map((it, idx) => (
              <PubItem key={`${g.id}-${idx}`} item={it} index={idx} />
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}

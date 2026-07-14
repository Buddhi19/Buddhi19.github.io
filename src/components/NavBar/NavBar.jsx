import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './NavBar.module.css';
import { useTheme } from '../../common/ThemeContext.jsx';
import sun from '../../assets/sun.svg';
import moon from '../../assets/moon.svg';
import CV from '../../assets/cv.pdf';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Education', to: '/education' },
  { label: 'Publications', to: '/publications' },
  { label: 'Awards', to: '/awards' },
  { label: 'Experience', to: '/experience' },
  { label: 'Extra', to: '/extra' },
];

function NavBar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const icon = theme === 'light' ? moon : sun;

  const getLinkClassName = ({ isActive }) =>
    [styles.link, isActive && styles.linkActive].filter(Boolean).join(' ');

  const getDrawerLinkClassName = ({ isActive }) =>
    [styles.drawerLink, isActive && styles.drawerLinkActive]
      .filter(Boolean)
      .join(' ');

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <NavLink to="/" end className={styles.brand} onClick={() => setOpen(false)}>
          Buddhi19
        </NavLink>

        <div className={styles.links}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={getLinkClassName}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className={styles.right}>
          <a href={CV} target="_blank" rel="noreferrer" className={styles.cvLink}>
            CV
          </a>
          <button className={styles.themeBtn} aria-label="Toggle theme" onClick={toggleTheme}>
            <img className={styles.icon} src={icon} alt="Theme toggle" />
          </button>
          <button
            className={styles.menuBtn}
            aria-label="Menu"
            onClick={() => setOpen((value) => !value)}
          >
            ☰
          </button>
        </div>
      </div>

      <div className={open ? styles.drawerOpen : styles.drawer}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={getDrawerLinkClassName}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        <a
          href={CV}
          target="_blank"
          rel="noreferrer"
          className={styles.drawerCvLink}
          onClick={() => setOpen(false)}
        >
          CV
        </a>
      </div>
    </nav>
  );
}

export default NavBar;

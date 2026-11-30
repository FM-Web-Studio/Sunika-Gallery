import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMoon, FiSettings, FiSun, FiZap, FiZapOff } from 'react-icons/fi';
import { usePrefs } from '../../hooks/usePrefs';
import { useAuth } from '../../hooks/useAuth';
import { LOGOS } from '../../lib/logos';
import { useSite } from '../../context/SiteContext';
import styles from './Header.module.css';

const LINKS = [
  { to: '/', label: 'Collection', end: true },
  { to: '/contact', label: 'Contact' },
];

const Header = () => {
  const { theme, toggleTheme, reduceMotion, toggleMotion } = usePrefs();
  const { copy } = useSite();
  const brand = copy('brand');
  const { pathname } = useLocation();
  const { isAdmin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    let queued = false;
    let room = 0;
    const measure = () => {
      queued = false;
      setScrolled(window.scrollY > window.innerHeight * 0.6);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${room > 0 ? Math.min(1, window.scrollY / room) : 0})`;
    };
    const size = new ResizeObserver(() => {
      room = document.documentElement.scrollHeight - window.innerHeight;
      measure();
    });
    size.observe(document.body);
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      size.disconnect();
    };
  }, []);

  const overHero = theme === 'dark' && pathname === '/' && !scrolled;

  return (
    <header className={`${styles.bar} ${overHero ? styles.overHero : styles.solid}`}>
      <nav className={styles.nav} aria-label="Main">
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <Link to="/" className={styles.brand} aria-label={`${brand.brandName} gallery home`}>
        <img src={LOGOS.mark} alt="" className={styles.mark} width="64" height="60" />
      </Link>

      <div className={styles.tools}>
        {isAdmin && (
          <Link to="/admin" className={styles.admin}><FiSettings aria-hidden="true" /> <span className={styles.adminLabel}>Admin</span></Link>
        )}
        <button
          type="button"
          className={styles.tool}
          onClick={toggleMotion}
          aria-pressed={reduceMotion}
          aria-label={reduceMotion ? 'Turn animations on' : 'Turn animations off'}
          title={reduceMotion ? 'Turn animations on' : 'Turn animations off'}
        >
          {reduceMotion ? <FiZapOff aria-hidden="true" /> : <FiZap aria-hidden="true" />}
        </button>
        <button
          type="button"
          className={styles.tool}
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
        </button>
        <Link to="/contact" className={styles.enquire}>Enquire</Link>
      </div>
      <span ref={progressRef} className={styles.progress} aria-hidden="true" />
    </header>
  );
};

export default Header;

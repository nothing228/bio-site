import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import MobileMenu from './MobileMenu';
import './Header.scss';

export default function Header() {
  const { t } = useLanguage();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/biography', label: t.nav.biography },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <motion.header
      className="header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="header__inner page-container">
        <NavLink to="/" className="header__logo nav-link">
          <span className="header__logo-bracket">&lt;</span>
          AB
          <span className="header__logo-bracket">/&gt;</span>
        </NavLink>

        <nav className="header__nav" aria-label="Main navigation">
          <ul className="header__nav-list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `header__nav-link nav-link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__controls">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <MobileMenu navItems={navItems} />
      </div>
    </motion.header>
  );
}

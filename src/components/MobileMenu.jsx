import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';
import './MobileMenu.scss';

export default function MobileMenu({ navItems }) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="mobile-menu">
      <motion.button
        type="button"
        className={`mobile-menu__burger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? t.menu.close : t.menu.open}
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
      >
        <span />
        <span />
        <span />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="mobile-menu__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.aside
              className="mobile-menu__drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <nav className="mobile-menu__nav" aria-label="Mobile navigation">
                <ul>
                  {navItems.map((item, i) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          `mobile-menu__link nav-link ${isActive ? 'is-active' : ''}`
                        }
                        onClick={close}
                      >
                        {item.label}
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mobile-menu__controls">
                <LanguageToggle />
                <ThemeToggle />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

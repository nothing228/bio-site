import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import './LanguageToggle.scss';

export default function LanguageToggle() {
  const { lang, toggleLanguage, t } = useLanguage();

  return (
    <motion.button
      type="button"
      className="lang-toggle"
      onClick={toggleLanguage}
      aria-label={t.lang.switch}
      whileTap={{ scale: 0.95 }}
    >
      <span className={`lang-toggle__opt ${lang === 'en' ? 'is-active' : ''}`}>EN</span>
      <span className="lang-toggle__divider" aria-hidden="true" />
      <span className={`lang-toggle__opt ${lang === 'ru' ? 'is-active' : ''}`}>RU</span>
    </motion.button>
  );
}

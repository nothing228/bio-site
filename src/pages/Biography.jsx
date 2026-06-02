import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import Timeline from '../components/Timeline';
import PageTransition from './PageTransition';
import './Biography.scss';

export default function Biography() {
  const { t } = useLanguage();

  return (
    <PageTransition className="biography">
      <div className="biography__header page-container">
        <motion.h1
          className="biography__title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {t.biography.title}
        </motion.h1>
        <motion.p
          className="biography__subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {t.biography.subtitle}
        </motion.p>
      </div>

      <div className="biography__timeline page-container">
        <Timeline items={t.biography.timeline} />
      </div>
    </PageTransition>
  );
}

import { useLanguage } from '../contexts/LanguageContext';
import './Footer.scss';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner page-container">
        <p className="footer__copy">
          © {year} Abduvohidov Behruz {t.footer.rights}
        </p>
        <p className="footer__built">{t.footer.built}</p>
      </div>
    </footer>
  );
}

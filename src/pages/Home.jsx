import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Typed from 'typed.js';
import { useLanguage } from '../contexts/LanguageContext';
import { useMediaQuery, QUERIES } from '../hooks/useMediaQuery';
import PageTransition from './PageTransition';
import './Home.scss';

const floatingShapes = [
  { size: 60, x: '10%', y: '20%', delay: 0 },
  { size: 40, x: '85%', y: '15%', delay: 0.5 },
  { size: 80, x: '75%', y: '70%', delay: 1 },
  { size: 50, x: '15%', y: '75%', delay: 1.5 },
  { size: 30, x: '50%', y: '85%', delay: 0.8 },
];

export default function Home() {
  const { t } = useLanguage();
  const typedRef = useRef(null);
  const heroRef = useRef(null);
  const isMobile = useMediaQuery(QUERIES.mobile);
  const prefersReducedMotion = useMediaQuery(QUERIES.reducedMotion);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion || isMobile ? [0, 0] : [0, 120]
  );
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  useEffect(() => {
    if (!typedRef.current) return undefined;

    const typed = new Typed(typedRef.current, {
      strings: t.home.typed,
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => typed.destroy();
  }, [t.home.typed, t]);

  return (
    <PageTransition className="home">
      <section className="hero" ref={heroRef}>
        <div className="hero__gradient" aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />

        {floatingShapes.map((shape, i) => (
          <motion.div
            key={i}
            className="hero__float"
            style={{
              width: shape.size,
              height: shape.size,
              left: shape.x,
              top: shape.y,
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [0, -20, 0],
                    rotate: [0, 180, 360],
                  }
            }
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: shape.delay,
              ease: 'easeInOut',
            }}
            aria-hidden="true"
          />
        ))}

        <motion.div
          className="hero__content page-container"
          style={{ y: parallaxY, opacity: parallaxOpacity }}
        >
          <motion.p
            className="hero__greeting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {t.home.greeting}
          </motion.p>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            {t.home.name}
          </motion.h1>

          <motion.p
            className="hero__role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {t.home.role}
          </motion.p>

          <motion.div
            className="hero__typed-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            <span ref={typedRef} className="hero__typed" />
          </motion.div>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {t.home.subtitle}
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
          >
            <Link to="/contact" className="hero__btn hero__btn--primary nav-link">
              {t.home.cta}
            </Link>
            <Link to="/biography" className="hero__btn hero__btn--secondary nav-link">
              {t.home.ctaBio}
            </Link>
          </motion.div>

          <motion.span
            className="hero__scroll"
            animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {t.home.scroll}
            <span className="hero__scroll-line" aria-hidden="true" />
          </motion.span>
        </motion.div>
      </section>

      <section className="home__skills page-container">
        <div className="skills-grid">
          {['React', 'Node.js', 'JavaScript', 'SCSS'].map(
            (skill, i) => (
              <motion.div
                key={skill}
                className="skills-grid__item"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                {skill}
              </motion.div>
            )
          )}
        </div>
      </section>
    </PageTransition>
  );
}

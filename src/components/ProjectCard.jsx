import { motion } from 'framer-motion';
import { useTouchDevice } from '../hooks/useTouchDevice';
import './ProjectCard.scss';

export default function ProjectCard({ project, index }) {
  const isTouch = useTouchDevice();

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={isTouch ? undefined : { y: -8 }}
    >
      <div className="project-card__glow" aria-hidden="true" />
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.description}</p>
      <ul className="project-card__tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <a
        href={project.link}
        className="project-card__link nav-link"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Project →
      </a>
    </motion.article>
  );
}

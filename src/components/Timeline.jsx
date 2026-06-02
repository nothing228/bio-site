import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './Timeline.scss';

function TimelineItem({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.li
      ref={ref}
      className="timeline__item"
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="timeline__marker" aria-hidden="true">
        <span className="timeline__dot" />
      </div>
      <div className="timeline__content">
        <time className="timeline__year">{item.year}</time>
        <h3 className="timeline__title">{item.title}</h3>
        <p className="timeline__company">{item.company}</p>
        <p className="timeline__desc">{item.description}</p>
      </div>
    </motion.li>
  );
}

export default function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((item, index) => (
        <TimelineItem key={`${item.year}-${index}`} item={item} index={index} />
      ))}
    </ol>
  );
}

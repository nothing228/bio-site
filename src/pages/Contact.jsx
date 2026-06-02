import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import ProjectCard from '../components/ProjectCard';
import PageTransition from './PageTransition';
import './Contact.scss';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = () => {
    const errs = {};
    const { name, email, message } = form;

    if (!name.trim()) errs.name = t.contact.form.errors.nameRequired;
    else if (name.trim().length < 2) errs.name = t.contact.form.errors.nameMin;

    if (!email.trim()) errs.email = t.contact.form.errors.emailRequired;
    else if (!EMAIL_REGEX.test(email)) errs.email = t.contact.form.errors.emailInvalid;

    if (!message.trim()) errs.message = t.contact.form.errors.messageRequired;
    else if (message.trim().length < 10) errs.message = t.contact.form.errors.messageMin;

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <PageTransition className="contact">
      <div className="contact__header page-container">
        <motion.h1
          className="contact__title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t.contact.title}
        </motion.h1>
        <motion.p
          className="contact__subtitle"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {t.contact.subtitle}
        </motion.p>
      </div>

      <div className="contact__body page-container">
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="contact-form__field">
            <label htmlFor="name">{t.contact.form.name}</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? 'has-error' : ''}
              autoComplete="name"
            />
            {errors.name && <span className="contact-form__error">{errors.name}</span>}
          </div>

          <div className="contact-form__field">
            <label htmlFor="email">{t.contact.form.email}</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? 'has-error' : ''}
              autoComplete="email"
            />
            {errors.email && <span className="contact-form__error">{errors.email}</span>}
          </div>

          <div className="contact-form__field">
            <label htmlFor="message">{t.contact.form.message}</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              className={errors.message ? 'has-error' : ''}
            />
            {errors.message && (
              <span className="contact-form__error">{errors.message}</span>
            )}
          </div>

          <motion.button
            type="submit"
            className="contact-form__submit"
            disabled={status === 'sending'}
            whileTap={{ scale: 0.97 }}
          >
            {status === 'sending' ? t.contact.form.sending : t.contact.form.submit}
          </motion.button>

          {status === 'success' && (
            <motion.p
              className="contact-form__success"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
            >
              {t.contact.form.success}
            </motion.p>
          )}
        </motion.form>

        <section className="contact__projects">
          <h2 className="contact__projects-title">{t.contact.projectsTitle}</h2>
          <div className="projects-grid">
            {t.contact.projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

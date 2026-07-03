import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import api from '../api/axios';
import SectionTitle from '../components/SectionTitle';
import SocialIcons from '../components/SocialIcons';
import './Contact.css';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const validate = (form) => {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }
  return errors;
};

const Contact = () => {
  const { data: profile } = useFetch('/profile');
  const { data: social } = useFetch('/social');

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await api.post('/contact', form);
      setStatus('success');
      setStatusMessage(response.data.message || 'Message received successfully');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setStatusMessage(err.message);
    }
  };

  return (
    <div className="page contact">
      <div className="container">
        <SectionTitle
          eyebrow="Get in touch"
          title="Let's build something"
          subtitle="Have a role, a project, or just a question? My inbox is open."
        />

        <div className="contact__grid">
          <div className="contact__info glass">
            <h3>Contact info</h3>

            {profile && (
              <ul className="contact__info-list">
                <li>
                  <span className="contact__info-label">Email</span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  <span className="contact__info-label">Phone</span>
                  <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                </li>
                <li>
                  <span className="contact__info-label">Location</span>
                  <span>{profile.location}</span>
                </li>
              </ul>
            )}

            {social && (
              <>
                <h3 className="contact__info-social-title">Find me online</h3>
                <SocialIcons social={social} />
              </>
            )}
          </div>

          <form className="contact__form glass" onSubmit={handleSubmit} noValidate>
            <div className="contact__field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="contact__error">{errors.name}</span>}
            </div>

            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="contact__error">{errors.email}</span>}
            </div>

            <div className="contact__field">
              <label htmlFor="subject">Subject (optional)</label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="What's this about?"
              />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about what you need..."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="contact__error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary contact__submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending...' : 'Send message'}
            </button>

            {status === 'success' && <p className="contact__status contact__status--success">{statusMessage}</p>}
            {status === 'error' && <p className="contact__status contact__status--error">{statusMessage}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;

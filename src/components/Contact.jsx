import { contact } from '../content';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <h2 className="contact__headline">{contact.headline}</h2>
        <div className="contact__links">
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="contact__link">
              <span className="contact__link-label">Email</span>
              <span className="contact__link-value">{contact.email}</span>
            </a>
          )}
          {contact.linkedin && (
            <a href={contact.linkedin} className="contact__link" target="_blank" rel="noopener noreferrer">
              <span className="contact__link-label">LinkedIn</span>
              <span className="contact__link-value">Lewis Jan</span>
            </a>
          )}
          {contact.other.map((item) => (
            <a key={item.label} href={item.url} className="contact__link" target="_blank" rel="noopener noreferrer">
              <span className="contact__link-label">{item.label}</span>
              <span className="contact__link-value">{item.handle}</span>
            </a>
          ))}
          {!contact.email && !contact.linkedin && contact.other.length === 0 && (
            <p className="contact__placeholder">Contact details coming soon.</p>
          )}
        </div>
      </div>
    </section>
  );
}

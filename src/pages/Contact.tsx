import { useState } from 'react';
import { CONTACT } from '../data';

export function Contact() {
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const href =
    'mailto:' + CONTACT.email +
    '?subject=' + encodeURIComponent('WeCode Parts enquiry' + (name ? ' from ' + name : '')) +
    '&body=' + encodeURIComponent(msg);
  const waHref = 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent((name ? 'Hi, I am ' + name + '. ' : 'Hi. ') + msg);
  return (
    <div className="wrap section">
      <h1 className="page-title">Contact WeCode Parts</h1>
      <p className="muted lead">Questions about a part, a kit or a pre-order? Zidan replies by email and WhatsApp.</p>
      <div className="contact-grid">
        <a className="contact-card" href={'mailto:' + CONTACT.email}>
          <h3>Email</h3>
          <p>{CONTACT.email}</p>
        </a>
        <a className="contact-card" href={'tel:' + CONTACT.phone.replace(/\s/g, '')}>
          <h3>Phone</h3>
          <p>{CONTACT.phone}</p>
        </a>
        <a className="contact-card wa-card" href={'https://wa.me/' + CONTACT.whatsapp} target="_blank" rel="noreferrer">
          <h3>WhatsApp</h3>
          <p>Chat with Zidan</p>
        </a>
      </div>
      <div className="panel form narrow">
        <h3>Send a message</h3>
        <p className="muted small">This opens your email app or WhatsApp with your message ready to send. Nothing is sent from this website.</p>
        <label className="field">
          <span>Your name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </label>
        <label className="field">
          <span>Message</span>
          <textarea rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="How can we help?" />
        </label>
        <div className="send-row">
          <a className="btn big" href={href}>Open in email</a>
          <a className="btn big wa" href={waHref} target="_blank" rel="noreferrer">Open WhatsApp</a>
        </div>
      </div>
      <p className="muted small center">
        WeCode Parts is a separate shop from the <a href={CONTACT.appUrl} target="_blank" rel="noreferrer">WeCode study app</a>.
      </p>
    </div>
  );
}

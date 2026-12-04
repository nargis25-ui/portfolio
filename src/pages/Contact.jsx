import React from "react";

const email = "nargis25@navgurukul.org";

export default function Contact() {
  return (
    <section className="page-section container contact-section">
      <p className="eyebrow">LET'S CONNECT</p>
      <h1 className="page-title">Have an idea? <span className="gradient-text">Let's talk.</span></h1>
      <p className="section-intro">I'm happy to connect with fellow developers, learning communities, and people working on thoughtful projects.</p>
      <div className="contact-layout">
        <div className="contact-card">
          <span className="contact-icon">@</span><p className="eyebrow">EMAIL</p><h2>Send me a message</h2>
          <p className="muted">For collaboration, learning opportunities, or just to say hello.</p>
          <a className="button button-primary" href={`mailto:${email}`}>Email Nargis <span>↗</span></a>
          <span className="contact-email">{email}</span>
        </div>
        <div className="contact-side">
          <div className="contact-side-card"><span className="card-icon">↗</span><h3>Professional network</h3><p>Connect with me on LinkedIn.</p><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">Open LinkedIn ↗</a></div>
          <div className="contact-side-card"><span className="card-icon">⌘</span><h3>Code & projects</h3><p>Explore my learning and project work on GitHub.</p><a href="https://github.com/nargis25-ui" target="_blank" rel="noreferrer">Open GitHub ↗</a></div>
        </div>
      </div>
      <p className="small-note">Check that your email and social profile URLs are correct before publishing your portfolio.</p>
    </section>
  );
}

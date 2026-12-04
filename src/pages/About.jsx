import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="page-section container">
      <p className="eyebrow">GET TO KNOW ME</p>
      <h1 className="page-title">A little <span className="gradient-text">about me.</span></h1>
      <p className="section-intro">A learner, a builder, and someone who believes that consistency matters more than knowing everything on day one.</p>
      <div className="about-layout">
        <div className="about-card profile-placeholder">
          <div className="avatar-mark">N<span>.</span></div>
          <p className="muted">Frontend developer in progress</p>
          <span className="profile-caption">CURIOUS · CREATIVE · CONSISTENT</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">MY STORY</p>
          <h2>Curious mind. <span className="gradient-text">Creative builder.</span></h2>
          <p>I'm Nargis, an aspiring frontend developer focused on creating responsive and user-friendly websites. I enjoy understanding how the web works and bringing ideas to life through code.</p>
          <p>Alongside my learning journey, I work as an IT Facilitator at NavGurukul, where I support students as they explore technology and develop problem-solving skills.</p>
          <p>I'm strengthening my skills in HTML, CSS, JavaScript, and React by practicing regularly and building projects. I value honest learning, collaboration, and steady improvement.</p>
          <Link className="text-link" to="/contact">Let's connect ↗</Link>
        </div>
      </div>
      <div className="info-grid">
        <article className="info-card"><span className="card-icon">✦</span><h3>What I enjoy</h3><p>Building interfaces, learning new tools, and solving practical problems.</p></article>
        <article className="info-card"><span className="card-icon">⌘</span><h3>How I work</h3><p>With curiosity, consistency, collaboration, and attention to detail.</p></article>
        <article className="info-card"><span className="card-icon">↗</span><h3>My direction</h3><p>Grow as a frontend developer and contribute to useful digital products.</p></article>
      </div>
    </section>
  );
}

import React from "react";
import { Link } from "react-router-dom";

const highlights = [
  { number: "01", title: "Frontend development", text: "Building responsive interfaces with HTML, CSS, JavaScript, and React." },
  { number: "02", title: "Learning by doing", text: "Turning concepts into practical projects and improving with every iteration." },
  { number: "03", title: "Community & teamwork", text: "Supporting learners and collaborating on ideas with real-world value." },
];

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="status-dot" /> OPEN TO LEARNING & COLLABORATION</p>
          <p className="hero-kicker">HELLO, I'M NARGIS</p>
          <h1>I turn ideas into <span className="gradient-text">web experiences.</span></h1>
          <p className="hero-description">
            I'm an aspiring frontend developer who enjoys creating clean,
            responsive, and easy-to-use interfaces. I'm learning through
            hands-on projects and sharing what I learn along the way.
          </p>
          <div className="button-row">
            <Link className="button button-primary" to="/projects">Explore my work <span>↗</span></Link>
            <Link className="button button-secondary" to="/contact">Get in touch</Link>
          </div>
          <div className="hero-meta"><span>India</span><i /> <span>Frontend development</span><i /> <span>Always learning</span></div>
        </div>

        <div className="hero-visual reveal" aria-label="Decorative code editor illustration">
          <div className="visual-glow" />
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="code-card">
            <div className="code-top"><div className="window-dots"><b /><b /><b /></div><span>nargis.jsx</span><small>● LIVE PREVIEW</small></div>
            <div className="code-body">
              <p><em>01</em> <span className="code-purple">const</span> <b>developer</b> = {"{"}</p>
              <p><em>02</em> &nbsp; name: <span className="code-green">"Nargis"</span>,</p>
              <p><em>03</em> &nbsp; focus: <span className="code-green">"Frontend"</span>,</p>
              <p><em>04</em> &nbsp; mindset: <span className="code-green">"Keep learning"</span></p>
              <p><em>05</em> {"}"};</p>
              <p className="code-gap"><em>06</em> </p>
              <p><em>07</em> <span className="code-purple">function</span> <span className="code-blue">build</span>() {"{"}</p>
              <p><em>08</em> &nbsp; <span className="code-purple">return</span> <span className="code-green">"Something useful"</span>;</p>
              <p><em>09</em> {"}"}</p>
            </div>
            <div className="code-bottom"><span className="status-dot" /> currently learning · React</div>
          </div>
          <div className="float-chip chip-html">HTML <b>5</b></div>
          <div className="float-chip chip-css">CSS <b>3</b></div>
          <div className="float-chip chip-js">JS <b>↗</b></div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <span>CURIOUS BY NATURE</span><i /> <span>CREATIVE BY PRACTICE</span><i /> <span>GROWING EVERY DAY</span>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div><p className="eyebrow">A LITTLE ABOUT MY APPROACH</p><h2>Small steps. <span className="gradient-text">Real progress.</span></h2></div>
          <Link className="text-link" to="/about">More about me ↗</Link>
        </div>
        <div className="highlight-grid">
          {highlights.map(item => (
            <article className="highlight-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <h3>{item.title}</h3><p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band container">
        <div><p className="eyebrow">HAVE AN IDEA?</p><h2>Let's make something <span className="gradient-text">meaningful.</span></h2></div>
        <Link className="button button-primary" to="/contact">Connect with me <span>↗</span></Link>
      </section>
    </>
  );
}

import React from "react";

export default function Experience() {
  return (
    <section className="page-section container">
      <p className="eyebrow">MY JOURNEY</p>
      <h1 className="page-title">Experience & <span className="gradient-text">learning.</span></h1>
      <p className="section-intro">The people, practice, and learning experiences helping me grow technically and personally.</p>
      <div className="timeline">
        <article className="timeline-item">
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-meta"><span className="eyebrow">COMMUNITY & LEADERSHIP</span><span className="timeline-label">CURRENT ROLE</span></div>
            <h2>IT Facilitator</h2><h3>NavGurukul</h3>
            <p>Supporting students in their technology learning journey, helping them understand concepts, practice technical skills, and approach problems step by step.</p>
            <div className="tag-list"><span>Mentoring</span><span>Communication</span><span>Problem solving</span><span>Teamwork</span></div>
          </div>
        </article>
        <article className="timeline-item">
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-meta"><span className="eyebrow">EDUCATION</span><span className="timeline-label">LEARNING</span></div>
            <h2>University studies</h2><h3>Eternal University · Baru Sahib, Sirmour</h3>
            <p>Building a foundation in software development and strengthening frontend knowledge through coursework, practice, and projects.</p>
          </div>
        </article>
        <article className="timeline-item">
          <div className="timeline-marker" />
          <div className="timeline-card">
            <div className="timeline-meta"><span className="eyebrow">PROJECT-BASED LEARNING</span><span className="timeline-label">PRACTICE</span></div>
            <h2>Frontend projects</h2><h3>Learning by building</h3>
            <p>Practicing HTML, CSS, JavaScript, React, and API integration through individual exercises and collaborative projects.</p>
          </div>
        </article>
      </div>
      <p className="small-note">Add accurate dates, degree/course details, and specific outcomes when you are ready.</p>
    </section>
  );
}

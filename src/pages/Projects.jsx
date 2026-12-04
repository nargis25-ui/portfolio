import React from "react";

const projects = [
  {
    number: "01", name: "EcoTrace AI", subtitle: "Digital sustainability tracker",
    type: "TEAM PROJECT · CODE4NATURE",
    description: "A sustainability-focused project concept that helps people understand the estimated environmental impact of digital activities and discover practical ways to reduce it.",
    stack: ["React", "JavaScript", "CSS", "Node.js"],
    github: "https://github.com/nargis25-ui/code-for-nature",
    status: "Team project",
    symbol: "◉",
  },
  {
    number: "02", name: "AI-Powered Content Generator", subtitle: "Learning project",
    type: "PERSONAL LEARNING",
    description: "A web app concept for generating content, summaries, ideas, and definitions with an AI API. Built as a practical way to learn JavaScript, API requests, and UI states.",
    stack: ["HTML", "CSS", "JavaScript", "Gemini API"],
    github: "",
    status: "Add repository link",
    symbol: "✳",
  },
];

export default function Projects() {
  return (
    <section className="page-section container">
      <p className="eyebrow">LEARNING THROUGH BUILDING</p>
      <h1 className="page-title">Selected <span className="gradient-text">projects.</span></h1>
      <p className="section-intro">A few projects that reflect what I'm learning, the problems I'm curious about, and how I turn ideas into working interfaces.</p>
      <div className="project-grid">
        {projects.map(project => (
          <article className="project-card" key={project.number}>
            <div className={`project-art project-art-${project.number}`}>
              <div className="project-art-top"><span>PROJECT / {project.number}</span><span>✦ FEATURED</span></div>
              <div className="project-art-symbol">{project.symbol}</div>
              <span className="art-caption">{project.subtitle}</span>
            </div>
            <div className="project-content">
              <p className="eyebrow">{project.type}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <div className="tag-list">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              <div className="project-links">
                {project.github ? <a href={project.github} target="_blank" rel="noreferrer">View on GitHub ↗</a> : <span className="muted">{project.status}</span>}
                <span className="project-status"><i /> {project.status}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="small-note">Before sharing publicly, confirm each repository link, project status, and technology list reflects your actual contribution.</p>
    </section>
  );
}

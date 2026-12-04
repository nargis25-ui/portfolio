import React from "react";

const groups = [
  { title: "Frontend foundations", note: "Core learning focus", icon: "</>", skills: ["HTML5", "CSS3", "JavaScript", "React"] },
  { title: "Tools & workflow", note: "Used in my projects", icon: "⌘", skills: ["Git", "GitHub", "VS Code", "Vite"] },
  { title: "Growing my skills", note: "Actively practicing", icon: "↗", skills: ["Responsive design", "React Hooks", "API integration", "Accessibility"] },
];

export default function Skills() {
  return (
    <section className="page-section container">
      <p className="eyebrow">MY TOOLKIT</p>
      <h1 className="page-title">Skills & <span className="gradient-text">technologies.</span></h1>
      <p className="section-intro">A snapshot of the technologies I use and the areas I'm actively improving. I prefer to represent my skills honestly and let my projects show my progress.</p>
      <div className="skill-grid">
        {groups.map((group, index) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span className="card-number">0{index + 1}</span></div>
            <div className="skill-card-heading"><h2>{group.title}</h2><span>{group.note}</span></div>
            <div className="skill-list">{group.skills.map(skill => <span className="skill-chip" key={skill}>{skill}<b>↗</b></span>)}</div>
          </article>
        ))}
      </div>
      <p className="small-note">Skill levels grow with practice. This page is intentionally focused on technologies and learning areas rather than inflated proficiency ratings.</p>
    </section>
  );
}

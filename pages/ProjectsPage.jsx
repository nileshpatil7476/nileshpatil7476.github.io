import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function ProjectsPage() {
  return <section id="projects" className="section_nav">
    <SectionTitle>SELECTED PROJECTS</SectionTitle>
    <div className="section-content-scroll"><div className="project-div">
      {portfolio.projects.map((project) => <div className="card border-light mb-3" key={project.title}>
        <div className="card-header">{project.title}</div>
        <div className="card-body"><p className="card-text">{project.description}<br /><span className="project-text">Technologies:</span> {project.technologies.join(", ")}</p></div>
      </div>)}
    </div></div>
  </section>;
}

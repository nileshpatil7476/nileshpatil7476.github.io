import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function SkillsPage() {
  return <section id="skills" className="section_nav">
    <SectionTitle>SKILLS</SectionTitle>
    <div className="section-content-scroll"><div className="flex-skills">{portfolio.skills.map((skill, index) => <div key={skill} className={index < 9 ? "skills-inner" : "skills-inner-languages"}>{skill}</div>)}</div></div>
  </section>;
}

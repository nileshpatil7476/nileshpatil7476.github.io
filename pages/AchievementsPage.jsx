import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function AchievementsPage() {
  return <section id="achievements" className="section_nav">
    <SectionTitle>ACHIEVEMENTS</SectionTitle>
    <div className="section-content-scroll"><ul>{portfolio.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul></div>
  </section>;
}

import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function ExperiencePage() {
  return <section id="experience" className="section_nav">
    <SectionTitle>EXPERIENCE</SectionTitle>
    <div className="section-content-scroll"><div className="row"><div className="col-md-12"><ul className="timeline">
      {portfolio.experience.map((job) => <li className="event" data-date={job.period} key={`${job.company}-${job.period}`}>
        <h3>{job.role} | <span className="orgnization">{job.company}{job.location && `, ${job.location}`}</span></h3>
        <p>{job.period}</p>
        <ul>{job.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
        {job.technologies && <p><b>Technologies:</b> {job.technologies.join(", ")}</p>}
        {job.achievements && <><h3>Key Achievements:</h3><ul>{job.achievements.map((item) => <li key={item}>{item}</li>)}</ul></>}
      </li>)}
    </ul></div></div></div>
  </section>;
}

import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function EducationPage() {
  return <section id="education" className="section_nav">
    <SectionTitle>EDUCATION</SectionTitle>
    <div className="section-content-scroll"><div className="row"><div className="col-md-12"><ul className="timeline">
      {portfolio.education.map((item) => <li className="event" data-date={item.period} key={`${item.degree}-${item.period}`}>
        <h3>{item.degree}{item.university && ` | ${item.university}`}</h3>
        <p>{item.institution}{item.location && `, ${item.location}`} | <span className="year">{item.period}</span><br />{item.field}<br />Score - {item.score}</p>
      </li>)}
    </ul></div></div></div>
  </section>;
}

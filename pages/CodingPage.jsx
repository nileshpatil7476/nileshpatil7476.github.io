import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function CodingPage() {
  return <section id="coding" className="section_nav">
    <SectionTitle>CODING PROFILES</SectionTitle>
    <div className="section-content-scroll"><div className="cod-flex">
      {portfolio.codingProfiles.map((profile) => <div className="cod-box" key={profile.name}>
        <a href={profile.url} target="_blank" rel="noreferrer"><img src={profile.image} alt={profile.name} /></a><br />
        <h6 className="cod-name">{profile.name}{profile.detail && `: ${profile.detail}`}</h6>
      </div>)}
    </div></div>
  </section>;
}

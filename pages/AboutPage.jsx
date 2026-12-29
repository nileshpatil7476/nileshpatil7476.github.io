import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function AboutPage() {
  const { profile } = portfolio;
  return <>
    <section id="aboutme" className="section_nav">
      <SectionTitle>ABOUT ME</SectionTitle>
      <div className="section-content-scroll">
      <div className="flex-container1">
        <div className="aboutme_inner aboutme_left"><img src={profile.photo} id="mypic" alt={profile.name} /></div>
        <div className="aboutme_inner aboutme_right">
          <p><span id="myname">{profile.name}</span><br /><b>{profile.headline}</b></p>
          <p><b>Email:</b><br /><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p><b>Phone Number:</b><br /><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></p>
          <p><b>Located at:</b><br />{profile.location}</p>
          <p><b>Resume:</b> <a href={profile.resume} target="_blank" rel="noreferrer"><i className="fa fa-download fa-2x text-black" aria-hidden="true" /></a></p>
        </div>
      </div>
      <div className="about-description">
        <h3>Description</h3>
      </div>
      <section id="intro"><div className="intro_css"><div id="intro_inner">
        <h5>Hello! I'm {profile.shortName.split(" ")[0]}.</h5>
        <p>{profile.summary}</p>
      </div></div></section>
      </div>
    </section>
  </>;
}

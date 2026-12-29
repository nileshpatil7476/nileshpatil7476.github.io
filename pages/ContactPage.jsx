import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function ContactPage() {
  const { profile } = portfolio;
  return <section id="contact" className="section_nav">
    <SectionTitle>CONTACT ME</SectionTitle>
    <div className="section-content-scroll"><div className="contact_css"><div className="contact_inner" id="contact_inner_right">
      <span className="my_name_footer">{profile.shortName}</span><br />
      <b>{profile.headline}</b><br /><br />
      <b>Email:</b><br /><a href={`mailto:${profile.email}`}>{profile.email}</a><br />
      <b>Phone Number:</b><br /><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a><br />
      <b>Location:</b><br />{profile.location}<br />
      <b>Resume:</b> <a href={profile.resume} target="_blank" rel="noreferrer" download><i className="fa fa-download fa-2x text-grey424242" aria-hidden="true" /></a>
      <br /><br /><hr />
      <a href={profile.social.linkedin} target="_blank" rel="noreferrer"><i className="fa fa-linkedin fa-2x icon-cog setclr" aria-hidden="true" /></a>
      <a href={profile.social.github} target="_blank" rel="noreferrer"><i className="fa fa-github fa-2x giticon icon-cog setclr" aria-hidden="true" /></a>
    </div></div></div>
  </section>;
}

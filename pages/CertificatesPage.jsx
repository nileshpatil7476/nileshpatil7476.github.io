import React from "react";
import SectionTitle from "./SectionTitle.jsx";
import portfolio from "../data/portfolio.json";

export default function CertificatesPage() {
  return <section id="certificates" className="section_nav">
    <SectionTitle>CERTIFICATES</SectionTitle>
    <div className="section-content-scroll"><div className="certi-flex">{portfolio.certificates.map((certificate) => <div className="certi-box" key={certificate.title}>
      <a href={certificate.url} target="_blank" rel="noreferrer"><img src={`/assets/images/${certificate.image}`} alt={certificate.title} /></a><br />
      <h6 className="certi-name">{certificate.title}</h6>
    </div>)}</div></div>
  </section>;
}

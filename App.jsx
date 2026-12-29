import React, { useState } from "react";
import portfolio from "./data/portfolio.json";
import AboutPage from "./pages/AboutPage.jsx";
import EducationPage from "./pages/EducationPage.jsx";
import ExperiencePage from "./pages/ExperiencePage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import SkillsPage from "./pages/SkillsPage.jsx";
import AchievementsPage from "./pages/AchievementsPage.jsx";
import CertificatesPage from "./pages/CertificatesPage.jsx";
import CodingPage from "./pages/CodingPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

const navigation = [
  { id: "about", label: "About Me", icon: "home", href: "#/about", Page: AboutPage },
  { id: "education", label: "Education", icon: "book", href: "#/education", Page: EducationPage },
  { id: "experience", label: "Experience", icon: "laptop", href: "#/experience", Page: ExperiencePage },
  { id: "projects", label: "Projects", icon: "briefcase", href: "#/projects", Page: ProjectsPage },
  { id: "skills", label: "Skills", icon: "cogs", href: "#/skills", Page: SkillsPage },
  { id: "achievements", label: "Achievements", icon: "trophy", href: "#/achievements", Page: AchievementsPage },
  { id: "certificates", label: "Certificates", icon: "certificate", href: "#/certificates", Page: CertificatesPage },
  { id: "coding", label: "Coding Profiles", icon: "code", href: "#/coding", Page: CodingPage },
  { id: "contact", label: "Contact", icon: "paper-plane", href: "#/contact", Page: ContactPage },
];

function Navigation({ page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <nav id="sidebar" style={{ backgroundColor: "#182153" }}>
    <div><div className="p-4">
      <img src={portfolio.profile.photo} className="topbar-profile-photo" alt={portfolio.profile.name} />
      <h1><a href="#/about" className="logo">{portfolio.profile.shortName} <span>{portfolio.profile.headline}</span></a></h1>
      <div className="mobile-page-selector">
        <button type="button" className="mobile-page-selector-button" aria-label={menuOpen ? "Close page menu" : "Open page menu"} aria-expanded={menuOpen} aria-controls="mobile-page-menu" onClick={() => setMenuOpen((open) => !open)}>
          <i className="fa fa-bars" aria-hidden="true" />
        </button>
        {menuOpen && <div id="mobile-page-menu" className="mobile-page-menu">
          {navigation.map((item) => <a key={item.id} href={item.href} aria-current={page === item.id ? "page" : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </div>}
      </div>
      <div className="nav_menu_portfolio"><ul className="list-unstyled components mb-5">
        {navigation.map((item) => <li key={item.id} className={page === item.id ? "active" : ""}>
          <a href={item.href} aria-current={page === item.id ? "page" : undefined}>
            <span className={`fa fa-${item.icon}`} aria-hidden="true" /> {item.label}
          </a>
        </li>)}
      </ul></div>
    </div></div>
  </nav>;
}

function Footer() {
  return <footer className="portfolio-footer" aria-label="Social links">
    <a href={portfolio.profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa fa-linkedin" aria-hidden="true" /></a>
    <a href={portfolio.profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa fa-github" aria-hidden="true" /></a>
  </footer>;
}

export default function App({ page }) {
  const selected = navigation.find((item) => item.id === page) || navigation[0];
  const Page = selected.Page;
  return <div className="wrapper d-flex align-items-stretch">
    <Navigation page={selected.id} />
    <main id="content" className="p-4 p-md-5 pt-5"><Page /></main>
    <Footer />
  </div>;
}

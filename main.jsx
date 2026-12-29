import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

const root = document.getElementById("root");

if (root) {
  const reactRoot = createRoot(root);
  const getPage = () => window.location.hash.replace(/^#\/?/, "") || "about";
  const renderPage = () => reactRoot.render(<App page={getPage()} />);

  window.addEventListener("hashchange", renderPage);
  renderPage();
}

import { filterProjects } from "./portfolio-filter.js";

const projects = [
  { name: "ร้านกาแฟออนไลน์", category: "ecommerce" },
  { name: "ระบบจองห้องประชุม", category: "webapp" },
  { name: "เว็บไซต์โรงแรมริมทะเล", category: "corporate" },
];

const list = document.querySelector("#project-list");
const empty = document.querySelector("#empty-state");

function render(category) {
  const items = filterProjects(projects, category);
  list.replaceChildren(...items.map((p) => Object.assign(document.createElement("li"), { textContent: p.name })));
  empty.hidden = items.length > 0;
  document.querySelectorAll(".filters button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.category === category)));
}

document.querySelectorAll("[data-category]").forEach((b) =>
  b.addEventListener("click", () => render(b.dataset.category)));
render("all");

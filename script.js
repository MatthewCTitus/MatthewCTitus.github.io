document.addEventListener("DOMContentLoaded", () => {
  const data = window.portfolio;
  if (!data) return;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("intro", data.intro);
  setText("aboutText", data.about);
  setText("year", new Date().getFullYear());

  const emailLink = document.getElementById("emailLink");
  if (emailLink && data.email) {
    emailLink.href = `mailto:${data.email}`;
    emailLink.textContent = "Get in touch ↗";
  }

  const strengths = document.getElementById("strengths");
  if (strengths) strengths.innerHTML = data.strengths.map(item => `<span class="tag">${escapeHTML(item)}</span>`).join("");

  const credentials = document.getElementById("credentials");
  if (credentials) {
    credentials.innerHTML = data.credentials.map(item => `
      <article class="credential-card">
        <div class="card-topline"><span class="mini-icon">✦</span><span class="credential-status">${escapeHTML(item.status)}</span></div>
        <h3>${escapeHTML(item.name)}</h3>
        <p class="issuer">${escapeHTML(item.issuer)}${item.date ? " · " + escapeHTML(item.date) : ""}</p>
        <p>${escapeHTML(item.detail)}</p>
      </article>`).join("");
  }

  const toolkit = document.getElementById("toolkit");
  if (toolkit) {
    toolkit.innerHTML = data.toolkit.map(group => `
      <article class="tool-card">
        <h3>${escapeHTML(group.title)}</h3>
        <div class="skill-tags">${group.items.map(item => `<span class="tag">${escapeHTML(item)}</span>`).join("")}</div>
      </article>`).join("");
  }

  const projectRoot = document.getElementById("projects");
  if (projectRoot) renderProjects(data.projects, "All");

  function renderProjects(projects, filter) {
    if (!projectRoot) return;
    const shown = filter === "All" ? projects : projects.filter(p => p.category === filter);
    projectRoot.innerHTML = shown.map(project => `
      <article class="project-card">
        <div class="project-card-head">
          <span class="project-category">${escapeHTML(project.category)}</span>
          <span class="project-status">${escapeHTML(project.status)}</span>
        </div>
        <p class="project-type">${escapeHTML(project.type)}</p>
        <h2>${escapeHTML(project.title)}</h2>
        <p class="project-description">${escapeHTML(project.description)}</p>
        <div class="skill-tags">${project.skills.map(skill => `<span class="tag">${escapeHTML(skill)}</span>`).join("")}</div>
        ${project.link ? `<a class="project-link" href="${escapeAttr(project.link)}" target="_blank" rel="noopener noreferrer">View project ↗</a>` : ""}
      </article>`).join("");
    const empty = document.getElementById("emptyState");
    if (empty) empty.hidden = shown.length !== 0;
  }

  const filters = document.getElementById("filters");
  if (filters) {
    const categories = ["All", ...new Set(data.projects.map(p => p.category))];
    filters.innerHTML = categories.map((category, index) =>
      `<button class="filter-button${index === 0 ? " selected" : ""}" type="button" data-filter="${escapeAttr(category)}">${escapeHTML(category)}</button>`
    ).join("");
    filters.addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      filters.querySelectorAll("button").forEach(item => item.classList.toggle("selected", item === button));
      renderProjects(data.projects, button.dataset.filter);
    });
  }
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function escapeAttr(value) { return escapeHTML(value); }

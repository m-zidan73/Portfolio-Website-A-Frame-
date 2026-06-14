(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];

  const loadingScreen = document.querySelector("#loading-screen");
  const startScreen = document.querySelector("#start-screen");
  const enterButton = document.querySelector("#enter-button");
  const overlay = document.querySelector("#detail-overlay");
  const closeButton = document.querySelector("#close-detail");
  const title = document.querySelector("#detail-title");
  const type = document.querySelector("#detail-type");
  const description = document.querySelector("#detail-description");
  const tools = document.querySelector("#detail-tools");
  const links = document.querySelector("#detail-links");
  const gallery = document.querySelector("#project-gallery");
  const scene = document.querySelector("#portfolio-scene");
  const shortcuts = document.querySelector("#project-shortcuts");

  function createPanel(project, index) {
    const panel = document.createElement("a-entity");
    panel.setAttribute("position", project.position);
    panel.setAttribute("data-project-id", project.id);
    panel.classList.add("clickable", "project-panel");

    const frame = document.createElement("a-box");
    frame.setAttribute("width", "2.6");
    frame.setAttribute("height", "2");
    frame.setAttribute("depth", "0.12");
    frame.setAttribute("material", `color: ${project.accent}; roughness: 0.85`);
    panel.appendChild(frame);

    const face = document.createElement("a-plane");
    face.setAttribute("position", "0 0 0.071");
    face.setAttribute("width", "2.25");
    face.setAttribute("height", "1.62");
    face.setAttribute("material", "color: #f7f3ea; roughness: 1");
    panel.appendChild(face);

    const number = document.createElement("a-text");
    number.setAttribute("value", `0${index + 1}`);
    number.setAttribute("position", "-0.95 0.55 0.09");
    number.setAttribute("align", "left");
    number.setAttribute("color", project.accent);
    number.setAttribute("width", "4.8");
    panel.appendChild(number);

    const label = document.createElement("a-text");
    label.setAttribute("value", project.title);
    label.setAttribute("position", "0 -0.05 0.09");
    label.setAttribute("align", "center");
    label.setAttribute("color", "#17202a");
    label.setAttribute("width", "2.8");
    panel.appendChild(label);

    const hint = document.createElement("a-text");
    hint.setAttribute("value", "Click to open");
    hint.setAttribute("position", "0 -0.63 0.09");
    hint.setAttribute("align", "center");
    hint.setAttribute("color", "#506172");
    hint.setAttribute("width", "2.6");
    panel.appendChild(hint);

    const hitArea = document.createElement("a-plane");
    hitArea.classList.add("clickable");
    hitArea.setAttribute("position", "0 0 0.13");
    hitArea.setAttribute("width", "2.6");
    hitArea.setAttribute("height", "2");
    hitArea.setAttribute("material", "color: #ffffff; opacity: 0; transparent: true");
    panel.appendChild(hitArea);

    hitArea.addEventListener("mouseenter", () => {
      panel.setAttribute("scale", "1.04 1.04 1.04");
    });

    hitArea.addEventListener("mouseleave", () => {
      panel.setAttribute("scale", "1 1 1");
    });

    hitArea.addEventListener("click", () => openProject(project.id));

    return panel;
  }

  function renderProjects() {
    projects.forEach((project, index) => {
      gallery.appendChild(createPanel(project, index));

      const shortcut = document.createElement("button");
      shortcut.type = "button";
      shortcut.textContent = `Project ${index + 1}`;
      shortcut.addEventListener("click", () => openProject(project.id));
      shortcuts.appendChild(shortcut);
    });
  }

  function openProject(projectId) {
    const project = projects.find((item) => item.id === projectId);
    if (!project) {
      return;
    }

    type.textContent = project.type;
    title.textContent = project.title;
    description.textContent = project.description;
    tools.innerHTML = "";
    links.innerHTML = "";

    project.tools.forEach((tool) => {
      const item = document.createElement("span");
      item.textContent = tool;
      tools.appendChild(item);
    });

    project.links.forEach((link) => {
      const item = document.createElement("a");
      item.href = link.url;
      item.target = "_blank";
      item.rel = "noreferrer";
      item.textContent = link.label;
      links.appendChild(item);
    });

    overlay.setAttribute("aria-hidden", "false");
  }

  function closeProject() {
    overlay.setAttribute("aria-hidden", "true");
  }

  function enterGallery() {
    startScreen.classList.add("is-hidden");
    shortcuts.classList.add("is-visible");
    scene.focus();
  }

  renderProjects();

  if (scene.hasLoaded) {
    loadingScreen.classList.add("is-hidden");
  } else {
    scene.addEventListener("loaded", () => {
      loadingScreen.classList.add("is-hidden");
    });
  }

  enterButton.addEventListener("click", enterGallery);
  closeButton.addEventListener("click", closeProject);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeProject();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProject();
    }
  });
})();

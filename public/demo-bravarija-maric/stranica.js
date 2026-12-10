const projects = [...document.querySelectorAll(".project")];
const filters = document.querySelector(".filters");
const gallery = document.querySelector(".gallery");
const resultCount = document.querySelector("#broj-radova");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("[data-filter]");
  if (!selected) return;

  const category = selected.dataset.filter;
  const showAll = category === "sve";
  gallery.classList.toggle("is-filtered", !showAll);
  for (const button of filters.querySelectorAll("[data-filter]")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  for (const project of projects) {
    project.hidden = !showAll && project.dataset.category !== category;
  }
  resultCount.textContent = `Broj prikazanih radova: ${projects.filter((project) => !project.hidden).length}`;
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("#foto-naslov");
const lightboxCount = lightbox.querySelector(".lightbox-count");
const closeButton = lightbox.querySelector("[data-close]");
let activeProjects = [];
let activeIndex = 0;
let opener;

function showPhoto(index) {
  activeIndex = (index + activeProjects.length) % activeProjects.length;
  const project = activeProjects[activeIndex];
  lightboxImage.src = project.href;
  lightboxImage.alt = project.querySelector("img").alt;
  lightboxTitle.textContent = project.querySelector("span").textContent;
  lightboxCount.textContent = `${activeIndex + 1} / ${activeProjects.length}`;
}

gallery.addEventListener("click", (event) => {
  const project = event.target.closest(".project");
  if (!project || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !lightbox.showModal) return;
  event.preventDefault();
  opener = project;
  activeProjects = projects.filter((item) => !item.hidden);
  showPhoto(activeProjects.indexOf(project));
  lightbox.showModal();
  closeButton.focus();
});

closeButton.addEventListener("click", () => lightbox.close());
lightbox.querySelector("[data-prev]").addEventListener("click", () => showPhoto(activeIndex - 1));
lightbox.querySelector("[data-next]").addEventListener("click", () => showPhoto(activeIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
  if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
});
lightbox.addEventListener("close", () => opener?.focus());

const servicePhoto = document.querySelector(".service-photo");
const serviceImage = servicePhoto.querySelector("img");
const serviceCaption = servicePhoto.querySelector("figcaption");

for (const details of document.querySelectorAll(".services details")) {
  details.addEventListener("toggle", () => {
    if (!details.open) return;
    serviceImage.src = details.dataset.photo;
    serviceImage.alt = details.dataset.caption;
    serviceCaption.textContent = details.dataset.caption;
  });
}

const inquiry = document.querySelector("#upit-form");
const service = inquiry.elements.usluga;
const description = inquiry.elements.opis;
const error = document.querySelector("#upit-greska");

inquiry.hidden = false;
document.querySelector("#upit-direktno").hidden = true;
for (const link of document.querySelectorAll(".strip a")) {
  link.addEventListener("click", () => {
    document.querySelector(link.hash).open = true;
  });
}
for (const link of document.querySelectorAll("[data-service]")) {
  link.addEventListener("click", () => {
    service.value = link.dataset.service;
  });
}

description.addEventListener("input", () => {
  error.hidden = true;
  description.removeAttribute("aria-invalid");
});
inquiry.addEventListener("submit", (event) => {
  event.preventDefault();
  const work = description.value.trim();
  if (!work) {
    error.hidden = false;
    description.setAttribute("aria-invalid", "true");
    description.focus();
    return;
  }

  const location = inquiry.elements.mjesto.value.trim();
  const dimensions = inquiry.elements.mjere.value.trim();
  const lines = ["Dobar dan! Zanima me ponuda za izradu po mjeri.", "", `Usluga: ${service.value}`];
  if (location) lines.push(`Mjesto ugradnje: ${location}`);
  if (dimensions) lines.push(`Približne mjere: ${dimensions}`);
  lines.push(`Opis radova: ${work}`);

  const destination = new URL(inquiry.action);
  destination.searchParams.set("text", lines.join("\n"));
  window.location.assign(destination.href);
});

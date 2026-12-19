/* Replace these null values with local asset paths when available. */
const assets = {
  cv: null // e.g. "assets/documents/mave-ancog-cv.pdf"
};

// Academic project illustrations are abstract icons until screenshots are available.
const projects = [
  ["Barangay Health Center Management System", "An academic application designed to manage barangay health center operations, including patient records, appointments, staff management, and billing.", ["Java", "Java Swing", "MySQL"], "health"],
  ["TaskFlow API", "A task management website demonstrating API integration, task management, and communication between the front end and back end.", ["PHP", "JavaScript", "MySQL"], "api"],
  ["Task Management System", "A full-stack task management application developed using PHP and MySQL, applying software design principles and structured application architecture.", ["PHP", "MySQL", "MVC"], "task"],
  ["Arduino Motion Detection System", "An Arduino-based project that uses motion detection and visual and audio indicators.", ["Arduino UNO R4 WiFi", "PIR Sensor", "RGB LED", "Buzzer"], "motion"],
  ["Weather Monitoring System", "An experimental weather monitoring project involving sensor readings, display integration, and weather information retrieval.", ["Arduino", "DHT11", "OLED Display", "Weather API"], "weather"]
];
const icons = {
  health: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M9 12h6m-3-3v6"/>',
  api: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  task: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="m8 10 2 2 5-5m-7 9h8"/>',
  motion: '<circle cx="12" cy="12" r="2"/><path d="M7 7a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16M20 4a11 11 0 0 1 0 16"/>',
  weather: '<path d="M7 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11-1 4.5 4.5 0 0 0 0 9Z"/>'
};
const list = document.querySelector("#project-list");
projects.forEach(([name, description, tags, icon], index) => {
  const card = document.createElement("article");
  card.className = "card project";
  // All interpolated values come from the static project data above.
  card.innerHTML = '<div class="project-art" aria-hidden="true"><span class="project-number">PROJECT 0' + (index + 1) + '</span><svg viewBox="0 0 24 24">' + icons[icon] + '</svg></div><div class="project-body"><h3>' + name + '</h3><p>' + description + '</p><div class="tags">' + tags.map(tag => '<span>' + tag + '</span>').join("") + '</div></div>';
  list.append(card);
});

const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// Track the section nearest the top of the viewport.
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...nav.querySelectorAll("a")];
function updateNavigation() {
  let current = sections[0].id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 150) current = section.id;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.at(-1).id;
  links.forEach(link => {
    const active = link.hash === "#" + current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches) {
  const roles = ["BSIT Student", "Aspiring Software Developer", "Tech Enthusiast"];
  const typed = document.querySelector("#typed");
  let role = 0, length = roles[0].length, deleting = true;
  function typeRole() {
    length += deleting ? -1 : 1;
    typed.textContent = roles[role].slice(0, length);
    let delay = deleting ? 45 : 85;
    if (length === 0) {
      deleting = false;
      role = (role + 1) % roles.length;
    } else if (length === roles[role].length) {
      deleting = true;
      delay = 2200;
    }
    window.setTimeout(typeRole, delay);
  }
  window.setTimeout(typeRole, 2200);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".section").forEach(section => {
      section.classList.add("reveal");
      observer.observe(section);
    });
  }
}

document.querySelector("#cv-button").addEventListener("click", () => {
  if (!assets.cv) {
    document.querySelector("#cv-status").textContent = "The CV will be available once the PDF is added.";
    return;
  }
  const link = document.createElement("a");
  link.href = assets.cv;
  link.download = "";
  link.click();
});

// The visitor sends the draft through their own email application.
document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
  const body = encodeURIComponent(data.get("message") + "\n\nFrom: " + data.get("name") + "\nEmail: " + data.get("email"));
  document.querySelector("#form-status").textContent = "Your email app should open with the draft. Send it there when ready.";
  window.location.href = "mailto:mabime1112@gmail.com?subject=" + subject + "&body=" + body;
});

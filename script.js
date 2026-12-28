const GITHUB_URL = "https://github.com/abdullahalfahim611-bot";
const CONTACT_EMAIL = "abdullahalfahim611@gmail.com";
const DEFAULT_AVATAR = "assets/profile-placeholder.svg";
const STORAGE_AVATAR_KEY = "fahim_portfolio_avatar_v1";

const PROJECTS = [
  {
    title: "Responsive Academic Portfolio",
    category: "web",
    description: "Clean multi-section portfolio built with semantic HTML5, CSS custom properties, and vanilla JavaScript.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    url: GITHUB_URL
  },
  {
    title: "Python OOP Lab Suite",
    category: "cs",
    description: "Superclass/subclass demonstrations, encapsulation patterns, and CLI utilities for 4th/CST coursework.",
    tags: ["Python", "OOP", "CLI"],
    url: GITHUB_URL
  },
  {
    title: "Hamming Code Error Simulator",
    category: "cs",
    description: "Interactive bit-level encoder and single-bit error detector for studying data transmission reliability.",
    tags: ["Algorithms", "Bitwise", "JavaScript"],
    url: GITHUB_URL
  },
  {
    title: "Logic Gate & Diagnostics Notes",
    category: "web",
    description: "Structured study reference covering TTL NAND, CMOS NOR behavior, and laptop health verification checklists.",
    tags: ["Digital Logic", "Docs", "UI"],
    url: GITHUB_URL
  }
];

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const contactForm = document.getElementById("contactForm");
const toast = document.getElementById("toast");
const profileImg = document.getElementById("profileImg");
const photoUpload = document.getElementById("photoUpload");
const resetPhotoBtn = document.getElementById("resetPhotoBtn");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function loadSavedAvatar() {
  try {
    const saved = localStorage.getItem(STORAGE_AVATAR_KEY);
    if (saved) profileImg.src = saved;
  } catch {
    // Ignore storage access errors
  }
}

photoUpload.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showToast("Please choose an image file.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || "");
    profileImg.src = dataUrl;
    try {
      localStorage.setItem(STORAGE_AVATAR_KEY, dataUrl);
    } catch {
      // Ignore quota errors for large images
    }
    showToast("Profile photo updated.");
  };
  reader.readAsDataURL(file);
});

resetPhotoBtn.addEventListener("click", () => {
  profileImg.src = DEFAULT_AVATAR;
  photoUpload.value = "";
  try {
    localStorage.removeItem(STORAGE_AVATAR_KEY);
  } catch {
    // Ignore storage errors
  }
  showToast("Reset to default photo.");
});

function renderProjects(filter = "all") {
  const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  projectsGrid.innerHTML = items
    .map(
      (p) => `
      <article class="card">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <ul class="tag-list">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
        <a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">View on GitHub →</a>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.dataset.theme === "dark" ? "light" : "dark";
  html.dataset.theme = next;
  showToast(`Switched to ${next} theme`);
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

copyEmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    showToast(`Copied ${CONTACT_EMAIL}`);
  } catch {
    showToast(CONTACT_EMAIL);
  }
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !email || !message) {
    showToast("Please fill out all fields.");
    return;
  }
  contactForm.reset();
  showToast(`Thanks, ${name}! Message ready for ${CONTACT_EMAIL}.`);
});

loadSavedAvatar();
renderProjects();

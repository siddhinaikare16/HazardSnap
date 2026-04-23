lucide.createIcons();

const toggle = document.getElementById("themeToggle");
const body = document.body;
const icon = document.getElementById("themeIcon");

// Default = dark
if (localStorage.getItem("theme") === "light") {
  body.classList.add("light");
  icon.setAttribute("data-lucide", "moon");
} else {
  icon.setAttribute("data-lucide", "sun");
}

// Toggle
toggle.onclick = () => {
  body.classList.toggle("light");

  if (body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
    icon.setAttribute("data-lucide", "moon");
  } else {
    localStorage.setItem("theme", "dark");
    icon.setAttribute("data-lucide", "sun");
  }

  lucide.createIcons();
};
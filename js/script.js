const eventDate = new Date("March 30, 2026 09:00:00").getTime();

const updateCountdown = () => {
  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;

  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    countdownEl.textContent = "Event is live!";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownEl.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
};

function showDay(day) {
  const day1 = document.getElementById("day1");
  const day2 = document.getElementById("day2");
  if (!day1 || !day2) return;

  day1.style.display = "none";
  day2.style.display = "none";

  const target = document.getElementById(day);
  if (target) target.style.display = "block";

  const buttons = document.querySelectorAll(".tabs button");
  buttons.forEach((btn) => btn.classList.remove("active"));
  const activeButton = document.querySelector(`.tabs button[data-day='${day}']`);
  if (activeButton) activeButton.classList.add("active");
}

const setupForms = () => {
  const regForm = document.getElementById("regForm");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(regForm);
      const entry = {
        name: formData.get("fullName"),
        email: formData.get("email"),
        college: formData.get("college"),
        time: new Date().toLocaleString(),
      };

      const registrations = JSON.parse(localStorage.getItem("registrations") || "[]");
      registrations.push(entry);
      localStorage.setItem("registrations", JSON.stringify(registrations));

      alert("Registration Successful!");
      regForm.reset();
      renderRegistrations();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message sent! We will get back soon.");
      contactForm.reset();
    });
  }
};

const renderRegistrations = () => {
  const list = document.getElementById("regList");
  const count = document.getElementById("regCount");
  if (!list || !count) return;

  const registrations = JSON.parse(localStorage.getItem("registrations") || "[]");
  count.textContent = `Total registrations: ${registrations.length}`;

  list.innerHTML = "";
  registrations.slice(-5).reverse().forEach((reg) => {
    const item = document.createElement("li");
    item.textContent = `${reg.name} (${reg.college}) — ${reg.time}`;
    list.appendChild(item);
  });
};

const setupThemeToggle = () => {
  const toggle = document.querySelector(".theme-toggle");
  if (!toggle) return;

  const applyTheme = (mode) => {
    document.body.classList.toggle("light", mode === "light");
    toggle.textContent = mode === "light" ? "Dark Mode" : "Light Mode";
    localStorage.setItem("theme", mode);
  };

  const saved = localStorage.getItem("theme") || "dark";
  applyTheme(saved);

  toggle.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light");
    applyTheme(isLight ? "dark" : "light");
  });
};

window.addEventListener("DOMContentLoaded", () => {
  updateCountdown();
  setInterval(updateCountdown, 1000);
  setupForms();
  showDay("day1");
  renderRegistrations();
  setupThemeToggle();
});

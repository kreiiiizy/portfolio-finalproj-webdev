// ===== Feature 1: Dark / light mode toggle (remembers your choice) =====
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(mode) {
  if (mode === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "Dark Mode";
  } else {
    document.body.classList.remove("light");
    themeBtn.textContent = "Light Mode";
  }
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("theme") || "dark";
} catch (e) {
  // storage unavailable, keep default
}
applyTheme(savedTheme);

themeBtn.addEventListener("click", function () {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // ignore
  }
});

// ===== Feature 2: Contact form validation + thank-you alert =====
const form = document.getElementById("contact-form");

function setError(id, text) {
  document.getElementById(id + "-error").textContent = text;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  let valid = true;

  setError("name", "");
  setError("email", "");
  setError("message", "");

  if (name === "") {
    setError("name", "Please enter your name.");
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    setError("email", "Please enter your email address.");
    valid = false;
  } else if (!emailPattern.test(email)) {
    setError("email", "Please enter a valid email address.");
    valid = false;
  }

  if (message === "") {
    setError("message", "Please write a message.");
    valid = false;
  }

  if (valid) {
    alert("Thank you for contacting me, " + name + "!");
    form.reset();
  }
});

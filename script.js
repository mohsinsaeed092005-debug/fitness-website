// 1. Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

// 2. BMI calculator
document.getElementById("bmiForm").addEventListener("submit", e => {
  e.preventDefault();
  const weight = Number(document.getElementById("weight").value);
  const height = Number(document.getElementById("height").value) / 100;
  const bmi = Number((weight / (height * height)).toFixed(1));

  let category = "Obese";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";

  document.getElementById("bmiResult").textContent = `Your BMI: ${bmi} (${category})`;
});

// 3. Contact form (demo only, message kahin send nahi hota)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("formMsg").textContent = "Demo form: message abhi send nahi hua.";
});

// 4. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 5. Theme switcher (choice browser mein save hoti hai)
const themeButtons = document.querySelectorAll(".themes button");

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  themeButtons.forEach(b => b.setAttribute("aria-pressed", b.dataset.set === name));
  try { localStorage.setItem("theme", name); } catch (e) {}
}

themeButtons.forEach(b => b.addEventListener("click", () => setTheme(b.dataset.set)));

let saved = "volt";
try { saved = localStorage.getItem("theme") || "volt"; } catch (e) {}
setTheme(saved);
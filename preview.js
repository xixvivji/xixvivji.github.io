const switcher = document.querySelector(".switcher");
const buttons = [...switcher.querySelectorAll("button")];

function showProject(selected) {
  for (const button of buttons) {
    const active = button === selected;
    const slide = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-pressed", String(active));
    slide.hidden = !active;
  }
}

for (const button of buttons) {
  button.addEventListener("click", () => showProject(button));
}
switcher.hidden = false;

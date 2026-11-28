import { getPage } from "./navigation.mjs";
const buttons = [...document.querySelectorAll("button[data-route]")];
const title = document.getElementById("view-title");
const description = document.getElementById("view-description");
for (const button of buttons) {
  button.addEventListener("click", () => {
    const page = getPage(button.dataset.route);
    title.textContent = page.title;
    description.textContent = page.description;
    for (const item of buttons) {
      if (item === button) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    }
    document.getElementById("view").focus();
  });
}

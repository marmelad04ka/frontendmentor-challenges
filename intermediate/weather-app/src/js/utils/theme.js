import {
  lightThemeSwitchTextBtnDom,
  darkThemeSwitchTextBtnDom,
} from "../constant/dom-elements.js";

export function setTheme(theme) {
  if (theme === "dark") {
    document.documentElement.classList.remove("theme-light");
    document.documentElement.classList.add("theme-dark");

    localStorage.setItem("theme", theme);
    lightThemeSwitchTextBtnDom.setAttribute("aria-pressed", false);
    darkThemeSwitchTextBtnDom.setAttribute("aria-pressed", true);
    lightThemeSwitchTextBtnDom.classList.remove("active-theme-btn");
    darkThemeSwitchTextBtnDom.classList.add("active-theme-btn");
  } else {
    document.documentElement.classList.remove("theme-dark");
    document.documentElement.classList.add("theme-light");

    localStorage.setItem("theme", theme);
    lightThemeSwitchTextBtnDom.setAttribute("aria-pressed", true);
    darkThemeSwitchTextBtnDom.setAttribute("aria-pressed", false);
    lightThemeSwitchTextBtnDom.classList.add("active-theme-btn");
    darkThemeSwitchTextBtnDom.classList.remove("active-theme-btn");
  }
}

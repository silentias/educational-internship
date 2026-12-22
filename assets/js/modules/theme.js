const STORAGE_KEY = "ais-textbook-theme";

function getPreferredTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function initTheme(button) {
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    button?.setAttribute("aria-label", theme === "dark" ? "Включить светлую тему" : "Включить темную тему");
  };

  applyTheme(getPreferredTheme());

  button?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
  });
}


import { primaryNavigation, searchableNavigation, textbookNavigation } from "../../data/navigation.js";
import { initCodeCopy } from "./modules/code-copy.js";
import { renderLinks } from "./modules/navigation.js";
import { initSearch } from "./modules/search.js";
import { initSidebar } from "./modules/sidebar.js";
import { initTheme } from "./modules/theme.js";
import { initQuizzes } from "./modules/quiz.js";

const root = document.body.dataset.root || ".";

function createLayout() {
  const header = document.querySelector("[data-site-header]");
  const sidebar = document.querySelector("[data-site-sidebar]");
  const footer = document.querySelector("[data-site-footer]");

  if (header) {
    header.innerHTML = `
      <div class="site-header__inner">
        <button class="icon-button" type="button" data-sidebar-toggle aria-label="Открыть меню" aria-controls="site-sidebar" aria-expanded="false">☰</button>
        <a class="site-brand" href="${root}/index.html">Архитектура ИС</a>
        <nav class="site-nav" data-primary-nav aria-label="Основная навигация"></nav>
        <div class="header-actions">
          <div class="search">
            <label class="visually-hidden" for="site-search">Поиск</label>
            <input class="search__input" id="site-search" type="search" placeholder="Поиск по учебнику" autocomplete="off" data-search-input>
            <div class="search-results" data-search-results></div>
          </div>
          <button class="icon-button" type="button" data-theme-toggle aria-label="Переключить тему">◐</button>
        </div>
      </div>`;
  }

  if (sidebar) {
    sidebar.id = "site-sidebar";
    sidebar.innerHTML = `
      <nav class="mobile-nav" data-mobile-nav aria-label="Основное меню"></nav>
      <nav data-textbook-nav aria-label="Содержание учебника"></nav>`;
  }
  if (footer) footer.textContent = `Электронный учебник по архитектуре информационных систем · ${new Date().getFullYear()}`;

  renderLinks(document.querySelector("[data-primary-nav]"), primaryNavigation, root, "nav-link");
  renderLinks(document.querySelector("[data-mobile-nav]"), primaryNavigation, root, "sidebar-link");
  renderLinks(document.querySelector("[data-textbook-nav]"), textbookNavigation, root, "sidebar-link");
  initSidebar(document.querySelector("[data-sidebar-toggle]"), sidebar);
  initTheme(document.querySelector("[data-theme-toggle]"));
  initSearch(document.querySelector("[data-search-input]"), document.querySelector("[data-search-results]"), searchableNavigation, root);
  initCodeCopy();
  initQuizzes();
}

createLayout();


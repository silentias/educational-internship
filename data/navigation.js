export const primaryNavigation = [
  { title: "Главная", path: "index.html" },
  { title: "Учебник", path: "pages/textbook.html" },
  { title: "О дисциплине", path: "pages/about.html" },
  { title: "Информационные разделы", path: "pages/sections.html" }
];

export const textbookNavigation = [
  { title: "1. Основы информационных систем", path: "textbook/01-information-systems/index.html" },
  { title: "2. Принципы функционирования ИС", path: "textbook/02-is-principles/index.html" },
  { title: "3. Архитектуры информационных систем", path: "textbook/03-is-architectures/index.html" },
  { title: "4. Архитектурные стили и шаблоны", path: "textbook/04-architectural-patterns/index.html" },
  { title: "5. Распределенные системы", path: "textbook/05-distributed-systems/index.html" },
  { title: "6. Сервис-ориентированная архитектура", path: "textbook/06-service-oriented-architecture/index.html" },
  { title: "7. Интеграция информационных систем", path: "textbook/07-system-integration/index.html" },
  { title: "8. Архитектура web-приложений", path: "textbook/08-web-architecture/index.html" }
];

export const utilityNavigation = [
  { title: "Тесты", path: "pages/tests.html" },
  { title: "Практика", path: "pages/practice.html" },
  { title: "Экзамен", path: "pages/exam.html" },
  { title: "Литература", path: "pages/references.html" },
  { title: "Контакты", path: "pages/contacts.html" }
];

export const searchableNavigation = [
  ...primaryNavigation,
  ...textbookNavigation,
  ...utilityNavigation
];


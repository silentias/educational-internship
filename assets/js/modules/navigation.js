function normalizePath(path) {
  return path.replace(/\/index\.html$/, "/");
}

function isCurrent(href) {
  const current = normalizePath(location.pathname);
  const target = normalizePath(new URL(href, location.href).pathname);
  return current === target;
}

export function renderLinks(container, items, root, className) {
  if (!container) return;

  const list = document.createElement("ul");
  list.className = className === "sidebar-link" ? "sidebar-list" : "site-nav-list";

  items.forEach((item) => {
    const listItem = document.createElement("li");
    const link = document.createElement("a");
    const href = `${root}/${item.path}`.replace(/\/+/g, "/").replace(":/", "://");
    link.className = className;
    link.href = href;
    link.textContent = item.title;
    if (isCurrent(href)) link.setAttribute("aria-current", "page");
    listItem.append(link);
    list.append(listItem);
  });

  container.replaceChildren(list);
}


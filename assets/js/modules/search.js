export function initSearch(input, results, items, root) {
  if (!input || !results) return;

  const close = () => {
    results.classList.remove("is-open");
    results.replaceChildren();
  };

  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase("ru");
    if (query.length < 2) return close();

    const matches = items.filter((item) => item.title.toLocaleLowerCase("ru").includes(query)).slice(0, 8);
    results.replaceChildren();

    matches.forEach((item) => {
      const link = document.createElement("a");
      link.className = "search-result";
      link.href = `${root}/${item.path}`.replace(/\/+/g, "/");
      link.textContent = item.title;
      results.append(link);
    });

    results.classList.toggle("is-open", matches.length > 0);
  });

  document.addEventListener("click", (event) => {
    if (!results.contains(event.target) && event.target !== input) close();
  });
}


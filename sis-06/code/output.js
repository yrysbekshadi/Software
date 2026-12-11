// User-facing output. textContent prevents request data becoming executable HTML.
export function showResult(element, result) {
  element.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = result.code;
  const detail = document.createElement("p");
  detail.textContent = result.message;
  element.append(title, detail);
  element.dataset.status = result.status.toLowerCase();
}

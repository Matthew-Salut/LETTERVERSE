export function renderPage(root, markup) {
  root.innerHTML = markup;
  root.focus({ preventScroll: true });
}

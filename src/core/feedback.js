export function showFeedback(element, message, type = "info") {
  if (!element) return;
  element.textContent = message;
  element.className = `feedback feedback-${type}`;
  element.setAttribute("role", "status");
}

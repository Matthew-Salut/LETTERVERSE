export function teacherControlsMarkup() {
  return `<section class="teacher-controls" aria-label="Teacher controls">
    <button class="control-button" data-action="pause">Ⅱ Pause</button>
    <button class="control-button" data-action="repeat">↻ Repeat sound</button>
    <button class="control-button" data-action="skip">→ Next question</button>
    <button class="control-button control-exit" data-action="exit">Back to games</button>
  </section>`;
}

// Walkthrough slides: arrow keys or j/k move between .slide cards, and a
// Present button shows one slide per screen (Esc leaves).
(function () {
  const slides = Array.from(document.querySelectorAll(".md-typeset .slide"));
  if (!slides.length) return;
  let i = 0;
  const go = (n) => {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, k) => s.classList.toggle("current", k === i));
    slides[i].scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const present = (on) => {
    document.body.classList.toggle("presenting", on);
    document.documentElement.classList.toggle("presenting", on);
    button.textContent = on ? "Exit (Esc)" : "Present";
    go(i);
  };
  const button = document.createElement("button");
  button.className = "slide-present";
  button.textContent = "Present";
  button.onclick = () => present(!document.body.classList.contains("presenting"));
  document.body.appendChild(button);
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (["ArrowRight", "j", "PageDown"].includes(e.key)) { e.preventDefault(); go(i + 1); }
    else if (["ArrowLeft", "k", "PageUp"].includes(e.key)) { e.preventDefault(); go(i - 1); }
    else if (e.key === "Escape") present(false);
  });
})();

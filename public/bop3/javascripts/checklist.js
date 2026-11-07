document.addEventListener("DOMContentLoaded", () => {
  const checkboxes = document.querySelectorAll(".task-list-control input[type='checkbox']");
  if (!checkboxes.length) return;

  const storageKey = "mkdocs_checklist_" + window.location.pathname;
  const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  const banner = document.getElementById("lab-progress-banner");

  const updateProgress = () => {
    const completed = Array.from(checkboxes).filter((cb) => cb.checked).length;
    if (banner) {
      banner.textContent = `Ellenőrzőlista állapota: ${completed} / ${checkboxes.length} kész`;
    }
  };

  checkboxes.forEach((cb, idx) => {
    cb.disabled = false;
    cb.checked = !!saved[idx];

    cb.addEventListener("change", () => {
      saved[idx] = cb.checked;
      localStorage.setItem(storageKey, JSON.stringify(saved));
      updateProgress();
    });
  });

  updateProgress();
});
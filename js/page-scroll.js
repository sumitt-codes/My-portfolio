// js/page-scroll.js
// Enables page-to-page navigation using vertical AND horizontal scroll,
// without changing existing UI or animations.

(function () {
  const pages = ["index.html", "about.html", "projects.html", "contact.html"];

  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const currentIndex = pages.indexOf(currentPath);

  if (currentIndex === -1) return;

  let isTransitioning = false;
  let lastScrollTime = 0;
  const SCROLL_COOLDOWN = 800; // ms
  const DELTA_THRESHOLD = 40;  // minimal scroll strength to trigger change

  function goToPage(index) {
    if (index < 0 || index >= pages.length) return;
    isTransitioning = true;
    window.location.href = pages[index];
  }

  function handleScroll(e) {
    const now = Date.now();
    if (isTransitioning || now - lastScrollTime < SCROLL_COOLDOWN) return;

    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);

    // Decide dominant direction: horizontal vs vertical
    if (absX < DELTA_THRESHOLD && absY < DELTA_THRESHOLD) return;

    lastScrollTime = now;

    if (absX > absY) {
      // Horizontal scroll
      if (e.deltaX > 0 && currentIndex < pages.length - 1) {
        goToPage(currentIndex + 1);
      } else if (e.deltaX < 0 && currentIndex > 0) {
        goToPage(currentIndex - 1);
      }
    } else {
      // Vertical scroll
      if (e.deltaY > 0 && currentIndex < pages.length - 1) {
        goToPage(currentIndex + 1);
      } else if (e.deltaY < 0 && currentIndex > 0) {
        goToPage(currentIndex - 1);
      }
    }
  }

  window.addEventListener("wheel", handleScroll, { passive: true });
})();







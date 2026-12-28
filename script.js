// Run code after the HTML document has finished loading
document.addEventListener("DOMContentLoaded", () => {
  // 1. Update the copyright year automatically in the footer
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    const nowYear = new Date().getFullYear();
    yearSpan.textContent = nowYear > 2026 ? `2026–${nowYear}` : "2026";
  }

  // 2. Auto-close the mobile navbar menu when a navigation link is clicked
  const navCollapse = document.getElementById("navbarMenu");
  const navLinks = document.querySelectorAll(".resort-navbar .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // 3. Highlight the active navbar link based on the current scroll position
  const targets = [
    { id: "home", elLink: document.querySelector('.resort-navbar .nav-link[href="#home"]') },
    { id: "about", elLink: document.querySelector('.resort-navbar .nav-link[href="#about"]') },
    { id: "hobby", elLink: document.querySelector('.resort-navbar .nav-link[href="#hobby"]') },
    { id: "contact", elLink: document.querySelector('.resort-navbar .nav-link[href="#contact"]') }
  ];

  const setActiveByScroll = () => {
    // Add an offset so the active state switches cleanly before the section hits the very top
    const pos = window.scrollY + 140;
    let current = targets[0];

    targets.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section && section.offsetTop <= pos) {
        current = item;
      }
    });

    // Clear previous active state and apply it to the current section's link
    navLinks.forEach((l) => l.classList.remove("active"));
    if (current && current.elLink) {
      current.elLink.classList.add("active");
    }
  };

  // Run on scroll (passive improves scroll performance) and once on initial page load
  window.addEventListener("scroll", setActiveByScroll, { passive: true });
  setActiveByScroll();

  // 4. Switch to the matching profile tab when a "Contact Me" button is clicked
  document.querySelectorAll(".contact-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTabId = btn.getAttribute("data-contact-target");
      const tabEl = document.getElementById(targetTabId);
      if (tabEl) {
        bootstrap.Tab.getOrCreateInstance(tabEl).show();
      }
    });
  });
});
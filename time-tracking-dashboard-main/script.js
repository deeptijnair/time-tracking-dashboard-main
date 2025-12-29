document.addEventListener("DOMContentLoaded", () => {
  const timeframeLinks = document.querySelectorAll(".timeframe-link");
  const activities = document.querySelectorAll(".activity");

  timeframeLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault(); // Prevent default link behavior

      // 1. Hide all content options
      activities.forEach((activity) => {
        activity.classList.add("hidden");
      });

      // Also remove active class from all links
      timeframeLinks.forEach((linkElement) => linkElement.classList.remove("text-white"));

      // 2. Identify the target content and show it
      const targetId = link.getAttribute("data-target");
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.remove("hidden");
        link.classList.add("text-white");
      }
    });
  });
});

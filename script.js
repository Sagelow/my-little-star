const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -30px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

document.querySelectorAll(".tappable").forEach((card) => {
  card.addEventListener("pointerdown", () => {
    card.classList.add("is-tapped");
  });

  ["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
    card.addEventListener(eventName, () => {
      card.classList.remove("is-tapped");
    });
  });
});

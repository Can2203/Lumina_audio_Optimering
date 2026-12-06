// ---------- Show us your Lumina: red cards fan out when scrolled into view ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".show").forEach((section) => {
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  // Cards start hidden behind the photo (jump there instantly, no animation)
  section.classList.add("is-instant", "is-waiting");
  void section.offsetWidth; // apply the start position before re-enabling animation
  section.classList.remove("is-instant");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.remove("is-waiting");
          observer.unobserve(section);
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(section);
});
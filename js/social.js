// "Read more" on each review: opens / closes the full text.
document.querySelectorAll(".review").forEach((review) => {
  const button = review.querySelector(".review_more");
  const label = review.querySelector(".review_more-label");
  if (!button || !label) return;

  button.addEventListener("click", () => {
    const open = review.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Read less" : "Read more";
  });
});

// ---------- ringe der flyver ud ----------
document.querySelectorAll(".highlights_speaker").forEach((speaker) => {
  speaker.addEventListener("click", () => speaker.classList.toggle("is-pulsing"));
  speaker.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      speaker.classList.toggle("is-pulsing");
    }
  });
});
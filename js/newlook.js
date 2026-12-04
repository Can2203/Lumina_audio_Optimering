// "New Look" feature carousel: prev/next buttons scroll one slide at a time.
document.querySelectorAll(".feature").forEach((feature) => {
  const track = feature.querySelector(".feature_track");
  const prev = feature.querySelector('[data-dir="prev"]');
  const next = feature.querySelector('[data-dir="next"]');
  if (!track || !prev || !next) return;

  // Distance to move = one slide + the gap between slides
  const step = () => {
    const slide = track.querySelector(".feature_slide");
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slide ? slide.getBoundingClientRect().width + gap : track.clientWidth;
  };

  // Grey out a button when you can't go further that way
  const updateButtons = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= maxScroll - 1;
  };

  prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
  next.addEventListener("click", () => track.scrollBy({ left: step() }));

  // Clicking a photo:
  //  - the photo in front  → go to the next slide (from the last one, back to the first)
  //  - a photo peeking in  → bring that photo to the front
  const slides = [...track.querySelectorAll(".feature_slide")];
  const currentIndex = () => Math.round(track.scrollLeft / step());

  slides.forEach((slide, i) => {
    const media = slide.querySelector(".feature_media");
    if (!media) return;

    media.addEventListener("click", () => {
      const current = currentIndex();
      let target = i === current ? i + 1 : i;
      if (target >= slides.length) target = 0;
      track.scrollTo({ left: target * step() });
    });
  });

  // Arrow keys work when the carousel is focused
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      track.scrollBy({ left: step() });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      track.scrollBy({ left: -step() });
    }
  });

  let ticking = false;
  track.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateButtons();
      ticking = false;
    });
  });

  window.addEventListener("resize", updateButtons);
  updateButtons();
});

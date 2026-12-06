// ---------- Carry Your Sound in Color: swatches swap the tote photos ----------



document.querySelectorAll(".colors").forEach((section) => {
  const totes = [...section.querySelectorAll(".colors_tote")];
  const swatches = section.querySelectorAll(".swatch");

  const STAGGER = 40; // ms between each bag, so the change ripples along the row
  const fadeTime = () =>
    (parseFloat(getComputedStyle(section).getPropertyValue("--tote-fade")) || 0.35) * 1000;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  let current = 0; // ignores older clicks if you click swatches quickly

  swatches.forEach((swatch) => {
    swatch.addEventListener("click", async () => {
      const src = swatch.dataset.tote;
      if (!src || swatch.getAttribute("aria-pressed") === "true") return;

      swatches.forEach((s) => s.setAttribute("aria-pressed", String(s === swatch)));
      const click = ++current;

      // 1. Load the new photo first (keeps the old one if the file is missing)
      const next = new Image();
      next.src = src;
      try {
        await next.decode();
      } catch {
        console.warn(`Tote photo not found: ${src}`);
        totes.forEach((img) => img.classList.remove("is-changing"));
        return;
      }
      if (click !== current) return;

      // 2. Fade the bags out, one after another
      totes.forEach((img, i) => {
        img.style.transitionDelay = `${i * STAGGER}ms`;
        img.classList.add("is-changing");
      });
      await wait(fadeTime() + totes.length * STAGGER);
      if (click !== current) return;

      // 3. Swap the photo while they're invisible, then fade back in
      totes.forEach((img) => (img.src = src));
      totes.forEach((img) => img.classList.remove("is-changing"));
      await wait(fadeTime() + totes.length * STAGGER);
      totes.forEach((img) => (img.style.transitionDelay = ""));
    });
  });
});
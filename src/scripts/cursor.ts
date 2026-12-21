let cursor: HTMLElement | null = null;

document.addEventListener("astro:before-swap", () => {
  document.documentElement.classList.remove("has-custom-cursor");
});

document.addEventListener("astro:page-load", () => {
  const isDesktop = matchMedia("(pointer: fine)").matches;
  if (!isDesktop) return;

  document.documentElement.classList.add("has-custom-cursor");

  cursor = document.getElementById("cursor");

  let currentScale = 1;

  const updateCursor = () => {
    if (cursor) {
      cursor.style.transform = `translate3d(${cursor.dataset.x || "0"}px, ${cursor.dataset.y || "0"}px, 0) scale(${currentScale})`;
    }
  };

  const onMouseMove = (e: MouseEvent) => {
    if (cursor) {
      cursor.dataset.x = String(e.clientX);
      cursor.dataset.y = String(e.clientY);
      cursor.style.opacity = "1";
      updateCursor();
    }
  };

  const onMouseOver = (e: MouseEvent) => {
    if (e.target instanceof Element && e.target.closest("a, button, input, [role=button]")) {
      currentScale = 1.3;
    } else {
      currentScale = 1;
    }
    updateCursor();
  };

  window.addEventListener("mousemove", onMouseMove);
  document.addEventListener("mouseover", onMouseOver);
});

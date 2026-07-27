(() => {
  const marquees = document.querySelectorAll(".proof-marquee");

  marquees.forEach((marquee) => {
    const track = marquee.querySelector(".proof-track");
    const firstSet = marquee.querySelector(".proof-set");
    if (!track || !firstSet) return;

    if (track.querySelectorAll(".proof-set").length < 3) {
      const clone = firstSet.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelectorAll("a").forEach((link) => link.setAttribute("tabindex", "-1"));
      clone.querySelectorAll("img").forEach((image) => image.setAttribute("alt", ""));
      track.appendChild(clone);
    }

    let setWidth = 0;
    let isDragging = false;
    let dragged = false;
    let startX = 0;
    let startScrollLeft = 0;

    const measure = () => {
      setWidth = firstSet.getBoundingClientRect().width;
      if (setWidth && (marquee.scrollLeft < 1 || marquee.scrollLeft > setWidth * 2)) {
        marquee.scrollLeft = setWidth;
      }
    };

    const wrap = () => {
      if (!setWidth) return;
      if (marquee.scrollLeft >= setWidth * 2) marquee.scrollLeft -= setWidth;
      if (marquee.scrollLeft <= 0) marquee.scrollLeft += setWidth;
    };

    marquee.addEventListener("pointerdown", (event) => {
      isDragging = true;
      dragged = false;
      startX = event.clientX;
      startScrollLeft = marquee.scrollLeft;
      marquee.classList.add("is-dragging");
      if (marquee.setPointerCapture) marquee.setPointerCapture(event.pointerId);
    });

    marquee.addEventListener("pointermove", (event) => {
      if (!isDragging) return;
      const distance = event.clientX - startX;
      dragged = dragged || Math.abs(distance) > 5;
      marquee.scrollLeft = startScrollLeft - distance;
      wrap();
    });

    const finishDrag = (event) => {
      if (!isDragging) return;
      isDragging = false;
      marquee.classList.remove("is-dragging");
      if (marquee.hasPointerCapture?.(event.pointerId)) marquee.releasePointerCapture(event.pointerId);
    };

    marquee.addEventListener("pointerup", finishDrag);
    marquee.addEventListener("pointercancel", finishDrag);
    marquee.addEventListener("dragstart", (event) => event.preventDefault());
    marquee.addEventListener("click", (event) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    }, true);

    measure();
    window.addEventListener("load", measure, { once: true });
    window.addEventListener("resize", measure);
  });
})();

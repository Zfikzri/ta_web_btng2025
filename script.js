let lastImageTimestamp = 0;
let lastCursorX = 0;
let lastCursorY = 0;
const movementThreshold = 5;

document.addEventListener("mousemove", (e) => {
  const currentTime = Date.now();
  const deltaX = e.pageX - lastCursorX;
  const deltaY = e.pageY - lastCursorY;
  const distance = Math.hypot(deltaX, deltaY);

  if (distance > movementThreshold) {
    if (currentTime - lastImageTimestamp > 100) {
      lastImageTimestamp = currentTime;

      const container = document.getElementById("floating-image");
      const imageSources = ["image1.png", "image2.png", "image3.png", "image4.png"];
      const src = imageSources[Math.floor(Math.random() * imageSources.length)];

      const img = document.createElement("img");
      img.src = src;
      img.className = "floating-image";
      img.style.left = `${e.pageX}px`;
      img.style.top = `${e.pageY}px`;

      container.appendChild(img);

      img.style.animation = "fadeIn 0.5s ease-out, pop 0.5s ease-out";

      const oldImages = container.querySelectorAll("img:not(:last-child)");
      oldImages.forEach((old) => {
        old.style.animation = "fadeOut 0.5s ease-out forwards";
        setTimeout(() => old.remove(), 1000);
      });
    }

    lastCursorX = e.pageX;
    lastCursorY = e.pageY;
  }
});
document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ duration: 1200, easing: "ease-in-out" });
});

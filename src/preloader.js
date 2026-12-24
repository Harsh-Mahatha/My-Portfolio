import { ScrollTrigger } from "gsap/ScrollTrigger";

async function waitForFonts() {
  const sheet = document.getElementById("webfonts");
  if (sheet?.media === "print") {
    await new Promise(resolve => {
      sheet.addEventListener("load", resolve, { once: true });
      sheet.addEventListener("error", resolve, { once: true });
    });
  }
  await document.fonts.ready;
}

// The first route has committed, including any lazy page bundle. Leave offscreen
// lazy images and videos to the browser so they don't block the first screen.
let started = false;
export function prepareFirstPage() {
  const loader = document.getElementById("preloader");
  if (!loader || started) return;
  started = true;

  const images = document.querySelectorAll('#root img:not([loading="lazy"])');
  Promise.allSettled([waitForFonts(), ...Array.from(images, image => image.decode())])
    .then(() => {
      if (!loader.isConnected) return;
      ScrollTrigger.refresh();
      loader.dispatchEvent(new Event("ready"));
    });
}

// Pause only the entrance. ScrollTrigger can measure the full scene underneath.
export function holdForPreloader(animation) {
  const loader = document.getElementById("preloader");
  if (!loader || loader.classList.contains("leaving")) return;
  animation.pause();
  const play = () => animation.play();
  loader.addEventListener("reveal", play, { once: true });
  return () => loader.removeEventListener("reveal", play);
}

// Register the service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("✅ Service Worker Registered"));
}

window.addEventListener("load", () => {
  const splash = document.getElementById("splash");
  const splashText = document.getElementById("splash-text");
  const introAudio = document.getElementById("intro-audio");
  const app = document.getElementById("app");

  const text = "WELCOME TO YOUR LIFE, PEACHES";
  let index = 0;

  // Function to type text one letter at a time
  function typeEffect() {
    if (index < text.length) {
      splashText.textContent += text[index];
      index++;
      setTimeout(typeEffect, 80); // speed of typing
    } else {
      // Wait 1.5 seconds, then fade out
      setTimeout(() => {
        splash.style.opacity = 0;
        setTimeout(() => {
          splash.style.display = "none";
          app.style.display = "block";
        }, 1000);
      }, 1500);
    }
  }

  // Play audio and start typing
  introAudio.play().catch(() => {
    console.log("Audio autoplay blocked — will require user interaction");
  });
  typeEffect();
});

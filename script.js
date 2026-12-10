const nav = document.querySelector(".nav-wrap");
const copyButton = document.querySelector(".copy-button");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

copyButton?.addEventListener("click", async () => {
  const text = copyButton.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
    copyButton.querySelector("span").textContent = "Copied";
  } catch {
    copyButton.querySelector("span").textContent = "Copy failed";
  }
  window.setTimeout(() => {
    copyButton.querySelector("span").textContent = "Copy";
  }, 1800);
});

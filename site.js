const tocToggle = document.querySelector("#toc-toggle");
const tocLinks = document.querySelector("#section-links");
const toc = tocToggle.closest(".section-toc");

toc.classList.add("is-interactive");
tocToggle.hidden = false;

tocToggle.addEventListener("click", () => {
  const expanded = tocToggle.getAttribute("aria-expanded") === "true";
  tocToggle.setAttribute("aria-expanded", String(!expanded));
});

tocLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    tocToggle.setAttribute("aria-expanded", "false");
  }
});

toc.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && tocToggle.getAttribute("aria-expanded") === "true") {
    tocToggle.setAttribute("aria-expanded", "false");
    tocToggle.focus();
  }
});

async function loadVisitorCount() {
  if (location.hostname !== "shuluoshu.github.io") return;

  document.querySelector("#visitor-preview-note").hidden = true;
  try {
    const response = await fetch("https://cdn.busuanzi.cc/api.php", {
      method: "POST",
      body: JSON.stringify({ url: "https://shuluoshu.github.io/", referrer: "" }),
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) return;

    const { busuanzi_site_uv: value } = await response.json();
    const count = Number(value);
    if (/^\d+$/.test(String(value)) && Number.isSafeInteger(count)) {
      document.querySelector("#visitor-count").textContent = count.toLocaleString();
    }
  } catch {
    // Keep the footer placeholder when the count is unavailable.
  }
}

loadVisitorCount();

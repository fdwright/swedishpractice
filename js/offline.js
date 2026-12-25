// Only for the GitHub copy: lets the site work offline and asks the browser to keep saved progress.

if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
navigator.storage?.persist?.().catch(() => {});

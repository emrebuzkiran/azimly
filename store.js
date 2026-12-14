"use strict";

const azimlyDevice = (() => {
  if (/Android/i.test(navigator.userAgent)) return "android";
  const isIPad = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/i.test(navigator.userAgent) || isIPad) return "ios";
  return "other";
})();
document.documentElement.dataset.device = azimlyDevice;

// Keep the landing source and placement together in the store campaign label.
const source = new URLSearchParams(location.search).get("utm_source");
const channel = /^[a-z0-9_-]{1,20}$/i.test(source || "") ? source : "web";
for (const link of document.querySelectorAll("a.store-link")) {
  const destination = new URL(link.href);
  const placement = link.dataset.channel || "short";
  destination.searchParams.set("ct", channel + "_" + placement);
  destination.searchParams.set("mt", "8");
  link.href = destination.href;
}
const mobileLink = document.querySelector(".mobile-download [data-platform=ios]");
if (mobileLink) {
  const appLink = new URL(document.querySelector(".store-link").href);
  appLink.searchParams.set("ct", channel + "_mobile");
  mobileLink.href = appLink.href;
}

const storeLanding = document.querySelector("[data-store-landing]");
if (storeLanding) {
  const iosLink = storeLanding.querySelector("[data-app-store]");
  if (azimlyDevice === "ios") window.location.replace(iosLink.href);

  let language = "tr";
  try {
    language = JSON.parse(localStorage.getItem("azimly-demo-v1"))?.lang === "en" ? "en" : "tr";
  } catch {
    // Use Turkish when the browser cannot read the saved preference.
  }
  document.documentElement.lang = language;
  if (language === "en") {
    document.title = "Download Azimly";
    for (const node of storeLanding.querySelectorAll("[data-english]")) {
      node.textContent = node.dataset.english;
    }
    iosLink.setAttribute("aria-label", "Download on the App Store");
    iosLink.querySelector("img").src = "../media/app-store-en.svg";
  }
}

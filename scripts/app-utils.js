// Shared browser utilities used by the application shell.

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function debounce(fn, waitMs = 70) {
  let timer = null;
  return (...args) => {
    if (timer !== null) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn(...args);
    }, waitMs);
  };
}

function formatPlnAngle(value, positiveHemisphere, negativeHemisphere) {
  const absolute = Math.abs(value);
  const hundredthsOfSeconds = Math.round(absolute * 3600 * 100);
  const degrees = Math.floor(hundredthsOfSeconds / 360000);
  const remainder = hundredthsOfSeconds - degrees * 360000;
  const minutes = Math.floor(remainder / 6000);
  const seconds = ((remainder - minutes * 6000) / 100).toFixed(2);
  const hemisphere = value < 0 ? negativeHemisphere : positiveHemisphere;
  return `${hemisphere}${degrees}° ${minutes}' ${seconds}"`;
}

function formatPlnPosition(airport, altitudeFeet = 0) {
  const sign = altitudeFeet < 0 ? "-" : "+";
  const altitude = Math.abs(altitudeFeet).toFixed(2).padStart(9, "0");
  return `${formatPlnAngle(airport.lat, "N", "S")},${formatPlnAngle(airport.lng, "E", "W")},${sign}${altitude}`;
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function sanitizePlnWaypointId(code, usedIds) {
  const base = code.normalize("NFKD").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10) || "AIRPORT";
  let id = base;
  let suffix = 1;
  while (usedIds.has(id)) {
    const suffixText = String(suffix++);
    id = `${base.slice(0, 10 - suffixText.length)}${suffixText}`;
  }
  usedIds.add(id);
  return id;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(`Copied "${text}"`);
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast(`Copied "${text}"`);
  } catch (error) {
    showToast(`Code: ${text}`);
  }
  document.body.removeChild(textarea);
}

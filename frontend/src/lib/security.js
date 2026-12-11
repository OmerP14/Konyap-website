/**
 * Small security helpers shared across the app.
 */

/** Escapes a value for safe interpolation into an HTML string (e.g. e-mail templates). */
export const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * Returns the URL only if it uses http(s); otherwise an empty string.
 * Prevents `javascript:` / `data:` URLs from DB content ending up in href/src.
 */
export const safeHttpUrl = (value) => {
  if (!value || typeof value !== "string") return "";
  try {
    const url = new URL(value.trim(), window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
};

/** Allowed upload MIME types for the admin panel (images + common video formats). */
export const ALLOWED_UPLOAD_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "video/mp4",
  "video/webm",
];

const EXT_BY_TYPE = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "image/svg+xml": "svg",
};

/**
 * Validates an upload and returns a safe file extension derived from its MIME type
 * (never from the user-supplied file name). Throws a user-facing (Turkish) error.
 * `extraTypes` lets a caller opt in to more types (e.g. SVG for the company logo).
 */
export const assertSafeUpload = (file, extraTypes = []) => {
  const allowed = [...ALLOWED_UPLOAD_TYPES, ...extraTypes];
  if (!file || !allowed.includes(file.type)) {
    throw new Error("Bu dosya türü desteklenmiyor. Yalnızca JPG, PNG, WEBP, AVIF, GIF, MP4 veya WEBM yükleyin.");
  }
  return EXT_BY_TYPE[file.type];
};

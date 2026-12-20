/**
 * Image URL optimization helpers for Cloudinary and local WebP assets.
 */

const PRESERVED_PNG_ASSETS = new Set([
  "/assets/images/favicon.png",
  "/assets/images/logo.png",
  "/assets/images/logo-light.png",
  "/assets/images/logo-white-bg.png",
  "/assets/images/joydigital-lime-logo.png",
]);

/**
 * Injects Cloudinary automatic format (`f_auto`), quality (`q_auto`),
 * and width limit (`w_<width>,c_limit`) transformations if missing.
 */
export function optimizeCloudinaryUrl(url?: string, width = 1200): string {
  if (!url || typeof url !== "string") return "";

  const trimmed = url.trim();
  if (!trimmed) return "";

  if (trimmed.includes("res.cloudinary.com") && trimmed.includes("/image/upload/")) {
    const [prefix, rest] = trimmed.split("/image/upload/");
    if (!rest) return trimmed;

    // Avoid duplicating transformations if already applied
    if (rest.includes("f_auto") && rest.includes("q_auto")) {
      return trimmed;
    }

    // If a version segment follows directly (e.g. v1794.../path), prepend transforms
    if (/^v\d+\//.test(rest)) {
      return `${prefix}/image/upload/f_auto,q_auto,w_${width},c_limit/${rest}`;
    }

    // Otherwise prepend missing f_auto,q_auto,w_... cleanly
    return `${prefix}/image/upload/f_auto,q_auto,w_${width},c_limit/${rest}`;
  }

  return trimmed;
}

/**
 * Maps local heavy PNG/JPG asset paths under `/assets/images/` to their `.webp`
 * equivalents while preserving explicitly excluded icon/logo PNGs.
 */
export function optimizeImageSrc(url?: string, width = 1200): string {
  if (!url || typeof url !== "string") return "";
  const optimizedRemote = optimizeCloudinaryUrl(url, width);

  if (
    optimizedRemote.startsWith("/assets/images/") &&
    /\.(png|jpe?g)$/i.test(optimizedRemote) &&
    !PRESERVED_PNG_ASSETS.has(optimizedRemote)
  ) {
    return optimizedRemote.replace(/\.(png|jpe?g)$/i, ".webp");
  }

  return optimizedRemote;
}

function getStoredPath(file) {
  // For S3 (multer-s3), multer sets file.key (object key) and file.location (full URL)
  if (!file) return null;
  if (file.key) return file.key; // store key and let frontend prepend uploadsBaseUrl
  if (file.location) return file.location; // fallback to full URL
  // For disk storage, multer sets file.path and file.filename
  // We want to store path relative to uploads/ so frontend can use uploadsBaseUrl
  if (file.path) {
    // Normalize to use forward slashes for URLs
    const normalized = file.path.replace(/\\/g, '/');
    const idx = normalized.indexOf('/uploads/');
    if (idx !== -1) {
      return normalized.substring(idx + 1); // remove leading slash
    }
    return file.filename || normalized;
  }
  return file.filename || null;
}

module.exports = { getStoredPath };

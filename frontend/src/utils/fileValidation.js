export function validateFile(file) {
  const allowed = ["image/png", "image/jpeg", "application/pdf"];

  if (!allowed.includes(file.type)) {
    alert("Invalid file type");
    return false;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Max size is 5MB");
    return false;
  }

  return true;
}
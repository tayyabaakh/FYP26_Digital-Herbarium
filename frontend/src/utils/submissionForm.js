// Shared helpers for the botanist submission forms (manual + AI).
// MAX_IMAGES / MAX_IMAGE_MB must match Backend/Middlewares/uploadMiddleware.js.
export const MAX_IMAGES = 5;
export const MAX_IMAGE_MB = 5;
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const FORM_FIELDS = [
  "name",
  "family",
  "habit",
  "flower_color",
  "collection_no",
  "collector_name",
  "collection_group_members",
  "collection_date",
  "locality",
  "habitat",
  "altitude",
  "latitude",
  "longitude",
];

export const INITIAL_FORM_DATA = Object.fromEntries(FORM_FIELDS.map((f) => [f, ""]));

// AI answers may be numbers or arrays (e.g. collection_no: 716). `.trim()` on those crashed submit.
export const toText = (value) => {
  if (Array.isArray(value)) return value.join(", ");
  if (value === null || value === undefined) return "";
  return String(value);
};

export const toDateInput = (value) => {
  const text = toText(value);
  return /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0, 10) : "";
};

// Saved submission (API shape) -> form state
export const submissionToFormData = (submission = {}) => {
  const data = { ...INITIAL_FORM_DATA };
  for (const field of FORM_FIELDS) data[field] = toText(submission[field]);
  data.name = [submission.name, submission.species].filter(Boolean).join(" ").trim();
  data.collection_date = toDateInput(submission.collection_date);
  return data;
};

// Returns { accepted: File[], error: string | null }
export const validateNewImages = (files, currentCount) => {
  const accepted = [];
  let error = null;

  for (const file of Array.from(files)) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      error = `"${file.name}" is not a JPG, PNG or WEBP image.`;
      continue;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      error = `"${file.name}" is larger than ${MAX_IMAGE_MB} MB.`;
      continue;
    }
    if (currentCount + accepted.length >= MAX_IMAGES) {
      error = `You can add at most ${MAX_IMAGES} images per specimen.`;
      break;
    }
    accepted.push(file);
  }

  return { accepted, error };
};

export const buildSubmissionFormData = (
  formData,
  { reason = "", newImages = [], removeImageIds = [], aiIdentified = false } = {}
) => {
  const data = new FormData();

  for (const field of FORM_FIELDS) {
    data.append(field, toText(formData[field]).trim());
  }
  data.append("submission_reason", reason.trim());
  data.append("ai_identified", aiIdentified ? "true" : "false");

  if (removeImageIds.length) {
    data.append("remove_image_ids", JSON.stringify(removeImageIds));
  }
  newImages.forEach((file) => data.append("images", file));

  return data;
};

import { useEffect, useMemo } from "react";
import { MAX_IMAGES, MAX_IMAGE_MB } from "../../../utils/submissionForm";

/**
 * Multi-image picker.
 *  - existingImages: images already saved on the server (draft) -> [{ id, url }]
 *  - removedIds:     ids of existing images the user marked for removal
 *  - newImages:      File[] picked in this session
 */
const ImageUploader = ({
  inputId = "specimen-images",
  title = "Upload plant images",
  hint,
  existingImages = [],
  removedIds = [],
  newImages = [],
  onAddFiles,
  onRemoveNew,
  onToggleExisting,
  disabled = false,
}) => {
  const previews = useMemo(
    () => newImages.map((file) => URL.createObjectURL(file)),
    [newImages]
  );

  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const keptExisting = existingImages.filter((img) => !removedIds.includes(img.id));
  const total = keptExisting.length + newImages.length;
  const full = total >= MAX_IMAGES;

  const handleChange = (e) => {
    if (e.target.files?.length) onAddFiles(e.target.files);
    e.target.value = ""; // allow picking the same file again
  };

  return (
    <div>
      <label
        htmlFor={inputId}
        className={`flex min-h-[120px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#cbded1] bg-[#f5faf7] px-4 text-center ${
          disabled || full ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:border-[#16a34a]"
        }`}
      >
        <p className="text-[14px] font-medium text-[#0b2d1d]">{title}</p>
        <p className="mt-1 text-[11px] text-[#739080]">
          {hint ||
            `Whole plant, leaves, flowers, seeds — JPG/PNG/WEBP, max ${MAX_IMAGE_MB}MB each, up to ${MAX_IMAGES} images`}
        </p>
        <p className="mt-1 text-[11px] font-semibold text-[#16a34a]">
          {total}/{MAX_IMAGES} images
        </p>
        <input
          id={inputId}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          disabled={disabled || full}
          onChange={handleChange}
        />
      </label>

      {(existingImages.length > 0 || newImages.length > 0) && (
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {existingImages.map((img, index) => {
            const removed = removedIds.includes(img.id);
            return (
              <div key={`old-${img.id ?? index}`} className="relative">
                <img
                  src={img.url}
                  alt=""
                  className={`h-24 w-full rounded-lg border border-[#dce7df] object-cover ${removed ? "opacity-30" : ""}`}
                />
                {img.id !== null && (
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => onToggleExisting(img.id)}
                    className="absolute right-1 top-1 rounded-full bg-white/90 px-2 text-[11px] font-semibold text-red-600 shadow"
                  >
                    {removed ? "Undo" : "✕"}
                  </button>
                )}
              </div>
            );
          })}

          {newImages.map((file, index) => (
            <div key={`new-${file.name}-${index}`} className="relative">
              <img
                src={previews[index]}
                alt={file.name}
                className="h-24 w-full rounded-lg border border-[#16a34a] object-cover"
              />
              <button
                type="button"
                disabled={disabled}
                onClick={() => onRemoveNew(index)}
                className="absolute right-1 top-1 rounded-full bg-white/90 px-2 text-[11px] font-semibold text-red-600 shadow"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;

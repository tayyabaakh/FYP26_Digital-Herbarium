import { useState } from "react";
import { submissionApi, draftSubmissionApi } from "../../../../api/authApi";

import FormInput from "../../../commons/Form/FormInput";
// import FormSelect from "../../../commons/Form/FormSelect";
import FormSectionTitle from "../../../commons/Form/FormSelectionTitle";
import { toast } from "react-toastify";
import SubmissionReasonModal from "./SubmissionReasonModal";

const INITIAL_FORM_DATA = {
  name: "",
  family: "",
  // species: "",
  altitude: "",
  collection_no: "",

  habitat: "",
  habit: "",
  flower_color: "",

  collector_name: "",
  collection_group_members: "",

  collection_date: "",
  locality: "",

  latitude: "",
  longitude: "",
  images: [],
};

const ManualSubmission = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReasonModal, setShowReasonModal] = useState(false);
  const [submissionReason, setSubmissionReason] = useState("");

  // ==========================================
  // FORM CHANGE
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const createFormData = (reason = "") => {
    const data = new FormData();

    data.append("submission_reason", reason.trim());
    data.append("name", formData.name.trim());
    data.append("family", formData.family.trim());
    // data.append("species", formData.species.trim());

    data.append("altitude", formData.altitude.trim());
    data.append("ai_identified", "false");

    data.append("collection_no", formData.collection_no.trim());

    data.append("habitat", formData.habitat.trim());

    data.append("habit", formData.habit.trim());

    data.append("flower_color", formData.flower_color.trim());

    data.append("collector_name", formData.collector_name.trim());

    data.append(
      "collection_group_members",
      formData.collection_group_members.trim(),
    );

    data.append("collection_date", formData.collection_date || "");

    data.append("locality", formData.locality.trim());

    data.append("latitude", formData.latitude || "");

    data.append("longitude", formData.longitude || "");

    // Add image
    // if (formData.image) {
    //   data.append("image", formData.image);
    // }

    // Add multiple images
  formData.images.forEach((image) => {
    data.append("images", image);
  });
    return data;
  };

  //   ==========================================
  //   hnadleImageChange
  //   ==========================================

  // const handleImageChange = (e) => {
  //   const file = e.target.files[0];

  //   if (!file) return;

  //   // Validate file type
  //   if (!file.type.startsWith("image/")) {
  //     alert("Please select an image file.");
  //     return;
  //   }

  //   // Validate file size - 5 MB
  //   if (file.size > 5 * 1024 * 1024) {
  //     alert("Image size must be less than 5 MB.");
  //     return;
  //   }

  //   setFormData((prev) => ({
  //     ...prev,
  //     image: file,
  //   }));
  // };
const handleImageChange = (e) => {
  const selectedFiles = Array.from(e.target.files);

  if (!selectedFiles.length) return;

  const MAX_IMAGES = 5;
  const MAX_SIZE = 5 * 1024 * 1024;

  const validFiles = [];

  for (const file of selectedFiles) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error(`${file.name}: Only JPG, PNG, and WEBP images are allowed.`);
      continue;
    }

    if (file.size > MAX_SIZE) {
      toast.error(`${file.name}: Image size must be less than 5 MB.`);
      continue;
    }

    validFiles.push(file);
  }

  setFormData((prev) => {
    const remainingSlots = MAX_IMAGES - prev.images.length;

    if (validFiles.length > remainingSlots) {
      toast.error(`You can upload a maximum of ${MAX_IMAGES} images.`);
    }

    return {
      ...prev,
      images: [
        ...prev.images,
        ...validFiles.slice(0, remainingSlots),
      ],
    };
  });

  // Allow selecting the same file again if needed
  e.target.value = "";
};

  //   ==========================================
  //   SUBMIT
  //   ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setShowReasonModal(true);
  };

  const confirmSubmission = async () => {
    if (isSubmitting) return;
    try {
      setIsSubmitting(true);
      const payload = createFormData(submissionReason);
      await submissionApi(payload);
      toast.success("Plant submission sent successfully!");
      setFormData({ ...INITIAL_FORM_DATA });
      setSubmissionReason("");
      setShowReasonModal(false);
    } catch (error) {
      console.error("Submission failed:", error);
      toast.error(error.response?.data?.message || "Failed to submit plant. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ==========================================
  // SAVE DRAFT
  // ==========================================

  const handleSaveDraft = async () => {
    try {
      setIsSubmitting(true);

      // const payload = createFormData();
      // payload.append("status", "draft");

      // console.log("Saving draft:", payload);

      // const response = await draftSubmissionApi(payload);

      // console.log("Draft saved:", response.data);


      const payload = createFormData();

      await draftSubmissionApi(payload);

      toast.success("Draft saved successfully!");
    } catch (error) {
      console.error("Draft save failed:", error);

      toast.error(error.response?.data?.message || "Failed to save draft.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mt-6 rounded-xl border border-[#dce7df] bg-white p-6">
        {/* ==========================================
            TAXONOMIC INFORMATION
        ========================================== */}

        <FormSectionTitle title="Taxonomic Information" />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormInput
            label="Scientific Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Adiantum capillus-veneris"
            required
          />

          {/* <FormInput
            label="Species"
            name="species"
            value={formData.species}
            onChange={handleChange}
            placeholder="e.g. capillus-veneris"
            required
          /> */}

          <FormInput
            label="Family"
            name="family"
            value={formData.family}
            onChange={handleChange}
            // options={[
            //   "Pteridaceae",
            //   "Asteraceae",
            //   "Fabaceae",
            //   "Poaceae",
            //   "Rosaceae",
            //   "Solanaceae",
            // ]}
            required
          />

          <FormInput
            label="Habit"
            name="habit"
            value={formData.habit}
            onChange={handleChange}
            placeholder="e.g. Herb, Shrub, Tree"
          />

          <FormInput
            label="Flower Color"
            name="flower_color"
            value={formData.flower_color}
            onChange={handleChange}
            placeholder="e.g. White, Yellow, Purple"
          />
        </div>

        {/* ==========================================
            COLLECTION DETAILS
        ========================================== */}

        <div className="mt-7">
          <FormSectionTitle title="Collection Details" />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput
              label="Collection No."
              name="collection_no"
              value={formData.collection_no}
              onChange={handleChange}
              placeholder="e.g. COL-2026-001"
            />

            <FormInput
              label="Collector Name(s)"
              name="collector_name"
              value={formData.collector_name}
              onChange={handleChange}
              placeholder="e.g. Dr. Ahmad Khan"
              required
            />

            {/* <FormInput
              label="Collection Group Members"
              name="collection_group_members"
              value={formData.collection_group_members}
              onChange={handleChange}
              placeholder="e.g. Ali, Ahmed, Sara"
            /> */}
              <FormInput
              label="Collection Date"
              name="collection_date"
              type="date"
              value={formData.collection_date}
              onChange={handleChange}
              required
            />
             <FormInput
              label="Locality"
              name="locality"
              value={formData.locality}
              onChange={handleChange}
              placeholder="e.g. University of Karachi Botanical Garden"
            />
             <FormInput
              label="Habitat"
              name="habitat"
              value={formData.habitat}
              onChange={handleChange}
              placeholder="e.g. Rocky slopes, riverbanks, forest floor..."
            />
          </div>

          {/* <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          

           
          </div> */}

          {/* <div className="mt-4">
            <label className="mb-2 block text-[13px] font-medium text-[#0b2d1d]">
              Habitat
            </label>

            <textarea
              name="habitat"
              value={formData.habitat}
              onChange={handleChange}
              rows={3}
              placeholder="e.g. Rocky slopes, riverbanks, forest floor..."
              className="w-full resize-none rounded-lg border border-[#cfe4d5] bg-[#f1fbf4] px-3 py-3 text-[13px] outline-none placeholder:text-[#88a496] focus:border-[#16a34a] focus:ring-1 focus:ring-[#16a34a]"
            />
          </div> */}
        </div>

        {/* ==========================================
            GEOGRAPHIC INFORMATION
        ========================================== */}

        <div className="mt-7">
          <FormSectionTitle title="Geographic Information" />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput
              label="Altitude"
              name="altitude"
              value={formData.altitude}
              onChange={handleChange}
              placeholder="e.g. 1000 m"
            />
            <FormInput
              label="Latitude"
              name="latitude"
              type="number"
              step="any"
              value={formData.latitude}
              onChange={handleChange}
              placeholder="e.g. 24.9412"
            />

            <FormInput
              label="Longitude"
              name="longitude"
              type="number"
              step="any"
              value={formData.longitude}
              onChange={handleChange}
              placeholder="e.g. 67.1148"
            />
          </div>
        </div>

        {/* ==========================================
            IMAGE
        ========================================== */}

        {/* <div className="mt-7">
          <FormSectionTitle title="Plant Images" />

          <label
            htmlFor="image"
            className="flex min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#cbded1] bg-[#f5faf7] hover:border-[#16a34a]"
          >
            <p className="text-[14px] font-medium text-[#0b2d1d]">
              Upload plant images
            </p>

            <p className="mt-1 text-[11px] text-[#739080]">
              Whole plant, leaves, flowers, seeds — JPG/PNG, max 20MB each
            </p>

            <input
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleImageChange}
            />
            {formData.image && <p>Selected image: {formData.image.name}</p>}
          </label>
        </div>*/}

        {/* ==========================================
    IMAGE
========================================== */}

<div className="mt-7">
  <FormSectionTitle title="Plant Images" />

  <label
    htmlFor="images"
    className="flex min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#cbded1] bg-[#f5faf7] hover:border-[#16a34a]"
  >
    <p className="text-[14px] font-medium text-[#0b2d1d]">
      Upload plant images
    </p>

    <p className="mt-1 text-[11px] text-[#739080]">
      Whole plant, leaves, flowers, seeds — JPG/PNG/WEBP, max 5 MB each
    </p>

    <p className="mt-1 text-[11px] text-[#739080]">
      Maximum 5 images
    </p>

    <input
      id="images"
      name="images"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      multiple
      className="hidden"
      onChange={handleImageChange}
    />
  </label>

  {formData.images.length > 0 && (
    <div className="mt-4 space-y-2">
      <p className="text-sm font-medium text-[#0b2d1d]">
        Selected Images ({formData.images.length}/5)
      </p>

      {formData.images.map((image, index) => (
        <div
          key={`${image.name}-${index}`}
          className="flex items-center justify-between rounded-lg border border-[#dce7df] bg-[#f5faf7] p-3"
        >
          <span className="truncate text-sm text-[#33483b]">
            {index + 1}. {image.name}
          </span>

          <button
            type="button"
            onClick={() => {
              setFormData((prev) => ({
                ...prev,
                images: prev.images.filter((_, i) => i !== index),
              }));
            }}
            className="ml-3 text-sm font-medium text-red-600"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )}
</div>

        {/* ==========================================
            ACTIONS
        ========================================== */}

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={handleSaveDraft}
            disabled={isSubmitting}
            className="rounded-lg border border-[#d5e2da] bg-white px-5 py-2.5 text-[13px] font-medium text-[#33483b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Save as Draft
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-[#16a34a] px-6 py-2.5 text-[13px] font-medium text-white hover:bg-[#12863c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Submit for Review"}
          </button>
        </div>
      </div>
      <SubmissionReasonModal
        open={showReasonModal}
        reason={submissionReason}
        setReason={setSubmissionReason}
        onCancel={() => setShowReasonModal(false)}
        onConfirm={confirmSubmission}
        submitting={isSubmitting}
      />
    </form>
  );
};

export default ManualSubmission;

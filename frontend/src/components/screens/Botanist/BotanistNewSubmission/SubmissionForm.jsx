import { useRef, useState } from "react";
import { toast } from "react-toastify";

import axiosInstance from "../../../../api/api";
import {
  submissionApi,
  draftSubmissionApi,
  updateDraftApi,
  submitDraftApi,
  deleteDraftApi,
  getSubmissionByIdApi,
} from "../../../../api/authApi";
import {
  INITIAL_FORM_DATA,
  FORM_FIELDS,
  MAX_IMAGES,
  buildSubmissionFormData,
  submissionToFormData,
  toText,
  validateNewImages,
} from "../../../../utils/submissionForm";

import FormInput from "../../../commons/Form/FormInput";
import FormSectionTitle from "../../../commons/Form/FormSelectionTitle";
import ImageUploader from "../../../commons/Form/ImageUploader";
import SubmissionReasonModal from "./SubmissionReasonModal";

const errorMessage = (error, fallback) => error?.response?.data?.message || fallback;

/**
 * One form for both "manual" and "ai" modes.
 *  - initialDraft: a saved draft (from GET /submissions/:id) to continue editing.
 *    Render with key={draft?.id ?? "new"} so switching drafts remounts the form.
 *  - onDone: called after a draft was submitted or deleted.
 */
const SubmissionForm = ({ mode = "manual", initialDraft = null, onDone }) => {
  const isAi = mode === "ai";

  const [formData, setFormData] = useState(() =>
    initialDraft ? submissionToFormData(initialDraft) : { ...INITIAL_FORM_DATA }
  );
  const [draftId, setDraftId] = useState(initialDraft?.id ?? null);
  const [existingImages, setExistingImages] = useState(initialDraft?.images ?? []);
  const [removedIds, setRemovedIds] = useState([]);
  const [newImages, setNewImages] = useState([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiUsed, setAiUsed] = useState(false);
  const [aiFilledCount, setAiFilledCount] = useState(0);

  const [showReasonModal, setShowReasonModal] = useState(false);
  const [submissionReason, setSubmissionReason] = useState(initialDraft?.submission_reason || "");

  const formRef = useRef(formData);
  formRef.current = formData;

  const keptExistingCount = existingImages.filter((i) => !removedIds.includes(i.id)).length;
  const busy = isSubmitting || isAnalyzing;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetAll = () => {
    setFormData({ ...INITIAL_FORM_DATA });
    setDraftId(null);
    setExistingImages([]);
    setRemovedIds([]);
    setNewImages([]);
    setAiUsed(false);
    setAiFilledCount(0);
    setSubmissionReason("");
    setShowReasonModal(false);
  };

  // ---------------------------------------------------------------- AI
  const runAIAnalysis = async (file) => {
    try {
      setIsAnalyzing(true);
      const payload = new FormData();
      payload.append("image", file);
      const response = await axiosInstance.post("/ai/identify", payload);
      const extracted = response.data?.extractedData || {};

      // AI only fills fields the botanist has not typed yet (it used to wipe the whole form).
      const current = formRef.current;
      const merged = { ...current };
      let filled = 0;
      for (const field of FORM_FIELDS) {
        let value = toText(extracted[field]).trim();
        if (!value || toText(current[field]).trim()) continue;
        if (field === "collection_date" && !/^\d{4}-\d{2}-\d{2}$/.test(value)) continue;
        if (field === "name" && !/\s/.test(value) && extracted.species) {
          value = `${value} ${toText(extracted.species).trim()}`.trim();
        }
        merged[field] = value;
        filled += 1;
      }
      setFormData(merged);
      setAiFilledCount(filled);
      setAiUsed(true);
      toast.info(
        filled
          ? `AI filled ${filled} field(s). Please check them before submitting.`
          : "AI could not read any new details. Please fill them in manually."
      );
    } catch (error) {
      console.error("AI Analysis failed:", error);
      toast.error(errorMessage(error, "AI failed to read the image. Please fill details manually."));
    } finally {
      setIsAnalyzing(false);
    }
  };

  // ------------------------------------------------------------ images
  const handleAddFiles = (files) => {
    const { accepted, error } = validateNewImages(files, keptExistingCount + newImages.length);
    if (error) toast.error(error);
    if (!accepted.length) return;
    setNewImages((prev) => [...prev, ...accepted]);
    if (isAi && !aiUsed) runAIAnalysis(accepted[0]);
  };

  const handleRemoveNew = (index) => setNewImages((prev) => prev.filter((_, i) => i !== index));

  const handleToggleExisting = (id) =>
    setRemovedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const rescanFirstImage = () => {
    if (newImages[0]) runAIAnalysis(newImages[0]);
  };

  // ------------------------------------------------------------ payload
  const payloadFor = () =>
    buildSubmissionFormData(formData, {
      reason: submissionReason,
      newImages,
      removeImageIds: removedIds,
      aiIdentified: aiUsed,
    });

  // -------------------------------------------------------------- draft
  const handleSaveDraft = async () => {
    if (busy) return;
    try {
      setIsSubmitting(true);
      let id = draftId;
      if (id) {
        await updateDraftApi(id, payloadFor());
      } else {
        const res = await draftSubmissionApi(payloadFor());
        id = res.draftId;
        setDraftId(id);
      }
      // Re-sync the image list (ids assigned by the server) so later edits/removals work.
      const fresh = await getSubmissionByIdApi(id);
      setExistingImages(fresh.submission.images || []);
      setRemovedIds([]);
      setNewImages([]);
      toast.success("Draft saved. Find it under My Submissions.");
    } catch (error) {
      console.error("Draft save failed:", error);
      toast.error(errorMessage(error, "Failed to save draft."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteDraft = async () => {
    if (!draftId || busy) return;
    if (!window.confirm("Delete this draft and its images? This cannot be undone.")) return;
    try {
      setIsSubmitting(true);
      await deleteDraftApi(draftId);
      toast.success("Draft deleted.");
      resetAll();
      onDone?.("deleted");
    } catch (error) {
      toast.error(errorMessage(error, "Failed to delete draft."));
    } finally {
      setIsSubmitting(false);
    }
  };

  // ------------------------------------------------------------- submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (busy) return;
    setShowReasonModal(true);
  };

  const confirmSubmission = async () => {
    if (isSubmitting) return;
    try {
      setIsSubmitting(true);
      if (draftId) {
        await submitDraftApi(draftId, payloadFor());
      } else {
        await submissionApi(payloadFor());
      }
      toast.success("Plant submission sent successfully!");
      const wasDraft = Boolean(draftId);
      resetAll();
      if (wasDraft) onDone?.("submitted");
    } catch (error) {
      console.error("Submission failed:", error);
      toast.error(errorMessage(error, "Failed to submit plant. Please try again."));
      setShowReasonModal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mt-6 rounded-xl border border-[#dce7df] bg-white p-6">
        {draftId && (
          <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-[12px] text-amber-800">
            Editing draft SUB-{String(draftId).padStart(4, "0")}. It is private until you submit it.
          </div>
        )}

        <FormSectionTitle title={isAi ? "AI Specimen Scanner & Images" : "Plant Images"} />
        <ImageUploader
          inputId={isAi ? "ai_images" : "images"}
          title={isAi ? "Upload specimen images — the first one is scanned for auto-fill" : "Upload plant images"}
          existingImages={existingImages}
          removedIds={removedIds}
          newImages={newImages}
          onAddFiles={handleAddFiles}
          onRemoveNew={handleRemoveNew}
          onToggleExisting={handleToggleExisting}
          disabled={busy}
        />
        {isAi && isAnalyzing && (
          <div className="mt-3 text-center text-xs font-semibold text-[#16a34a]">
            Scanning specimen sheet and extracting fields...
          </div>
        )}
        {isAi && !isAnalyzing && newImages.length > 0 && (
          <div className="mt-3 flex items-center justify-between text-xs text-[#739080]">
            <span>{aiUsed ? `AI filled ${aiFilledCount} field(s).` : "Not scanned yet."}</span>
            <button type="button" onClick={rescanFirstImage} className="font-semibold text-[#16a34a] underline">
              Re-scan first image (fills empty fields only)
            </button>
          </div>
        )}

        <div className="mt-7">
          <FormSectionTitle title="Taxonomic Information" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput label="Scientific Name" name="name" value={formData.name} onChange={handleChange}
              placeholder="e.g. Adiantum capillus-veneris" required />
            <FormInput label="Family" name="family" value={formData.family} onChange={handleChange} required />
            <FormInput label="Habit" name="habit" value={formData.habit} onChange={handleChange}
              placeholder="e.g. Herb, Shrub, Tree" />
            <FormInput label="Flower Color" name="flower_color" value={formData.flower_color} onChange={handleChange}
              placeholder="e.g. White, Yellow, Purple" />
          </div>
        </div>

        <div className="mt-7">
          <FormSectionTitle title="Collection Details" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput label="Collection No." name="collection_no" value={formData.collection_no}
              onChange={handleChange} placeholder="e.g. COL-2026-001" />
            <FormInput label="Collector Name(s)" name="collector_name" value={formData.collector_name}
              onChange={handleChange} placeholder="e.g. Dr. Ahmad Khan" required />
            <FormInput label="Collection Group Members" name="collection_group_members"
              value={formData.collection_group_members} onChange={handleChange} placeholder="e.g. Ali, Ahmed, Sara" />
            <FormInput label="Collection Date" name="collection_date" type="date" value={formData.collection_date}
              onChange={handleChange} required />
            <FormInput label="Locality" name="locality" value={formData.locality} onChange={handleChange}
              placeholder="e.g. University of Karachi Botanical Garden" />
            <FormInput label="Habitat" name="habitat" value={formData.habitat} onChange={handleChange}
              placeholder="e.g. Rocky slopes, riverbanks, forest floor..." />
          </div>
        </div>

        <div className="mt-7">
          <FormSectionTitle title="Geographic Information" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormInput label="Altitude" name="altitude" value={formData.altitude} onChange={handleChange}
              placeholder="e.g. 1000 m" />
            <FormInput label="Latitude" name="latitude" value={formData.latitude} onChange={handleChange}
              placeholder="e.g. 24.9412" />
            <FormInput label="Longitude" name="longitude" value={formData.longitude} onChange={handleChange}
              placeholder="e.g. 67.1148" />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          {draftId && (
            <button type="button" onClick={handleDeleteDraft} disabled={busy}
              className="mr-auto rounded-lg border border-red-200 bg-white px-5 py-2.5 text-[13px] font-medium text-red-600 disabled:opacity-50">
              Delete Draft
            </button>
          )}
          <button type="button" onClick={handleSaveDraft} disabled={busy}
            className="rounded-lg border border-[#d5e2da] bg-white px-5 py-2.5 text-[13px] font-medium text-[#33483b] disabled:cursor-not-allowed disabled:opacity-50">
            {isSubmitting ? "Saving..." : draftId ? "Update Draft" : "Save as Draft"}
          </button>
          <button type="submit" disabled={busy}
            className="rounded-lg bg-[#16a34a] px-6 py-2.5 text-[13px] font-medium text-white hover:bg-[#12863c] disabled:cursor-not-allowed disabled:opacity-50">
            {isSubmitting ? "Submitting..." : "Submit for Review"}
          </button>
        </div>
        <p className="mt-2 text-right text-[11px] text-[#739080]">Up to {MAX_IMAGES} images, max 5 MB each.</p>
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

export default SubmissionForm;

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { getSubmissionByIdApi } from "../../../../api/authApi";
import ManualSubmission from "./ManualSubmission";
import AISubmission from "./AISubmission";

const BotanistNewSubmission = () => {
  const [submissionMode, setSubmissionMode] = useState("manual");
  const location = useLocation();
  const navigate = useNavigate();
  const draftIdFromRoute = location.state?.draftId ?? null;
  const [draft, setDraft] = useState(null);
  const [loadingDraft, setLoadingDraft] = useState(Boolean(draftIdFromRoute));

  // "Continue editing" in My Submissions navigates here with { draftId }
  useEffect(() => {
    if (!draftIdFromRoute) return;
    let cancelled = false;
    (async () => {
      try {
        setLoadingDraft(true);
        const res = await getSubmissionByIdApi(draftIdFromRoute);
        if (cancelled) return;
        if (res.submission.status !== "draft") {
          toast.error("Only drafts can be edited.");
          navigate("/botanist/my-submissions", { replace: true });
          return;
        }
        setDraft(res.submission);
      } catch (error) {
        if (!cancelled) toast.error(error.response?.data?.message || "Could not load the draft.");
      } finally {
        if (!cancelled) setLoadingDraft(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [draftIdFromRoute, navigate]);

  const handleDone = (result) => {
    setDraft(null);
    navigate(result === "submitted" ? "/botanist/my-submissions" : "/botanist/new-submission", {
      replace: true,
      state: null,
    });
  };

  return (
    <div className="min-h-full bg-[#f7faf8] px-6 py-7">
      <div className="mx-auto max-w-[840px]">

        {/* PAGE TITLE */}
        <div>
          <h1 className="text-[22px] font-semibold text-[#092b1b]">
            New Plant Submission
          </h1>

          <p className="mt-1 text-[14px] text-gray-500">
            Add a new specimen to the Flora-Digitalis herbarium
          </p>
        </div>

        {/* MODE SELECTOR */}
        <div className="mt-6 flex gap-3">

          {/* MANUAL ENTRY */}
          <button
            type="button"
            onClick={() => setSubmissionMode("manual")}
            className={`flex h-[61px] w-[192px] items-center gap-3 rounded-xl border px-5 text-left transition ${
              submissionMode === "manual"
                ? "border-[#16a34a] bg-[#eafff0]"
                : "border-[#dce7df] bg-white hover:border-[#b9c9bf]"
            }`}
          >
            <div className="text-[20px]">
              📋
            </div>

            <div>
              <p className="text-[14px] font-medium text-[#0b2d1d]">
                Manual Entry
              </p>

              <p className="mt-0.5 text-[11px] text-gray-500">
                Fill in all fields manually
              </p>
            </div>
          </button>

          {/* AI ASSISTED */}
          <button
            type="button"
            onClick={() => setSubmissionMode("ai")}
            className={`flex h-[61px] w-[230px] items-center gap-3 rounded-xl border px-5 text-left transition ${
              submissionMode === "ai"
                ? "border-[#16a34a] bg-[#eafff0]"
                : "border-[#dce7df] bg-white hover:border-[#b9c9bf]"
            }`}
          >
            <div className="text-[20px]">
              🤖
            </div>

            <div>
              <p className="text-[14px] font-medium text-[#0b2d1d]">
                AI-Assisted
              </p>

              <p className="mt-0.5 text-[11px] text-gray-500">
                Upload image, auto-fill with AI
              </p>
            </div>
          </button>
        </div>

        {/* CONTENT */}
        {loadingDraft ? (
          <p className="mt-6 text-sm text-gray-500">Loading draft...</p>
        ) : submissionMode === "manual" ? (
          <ManualSubmission key={draft?.id ?? "new"} initialDraft={draft} onDone={handleDone} />
        ) : (
          <AISubmission key={draft?.id ?? "new"} initialDraft={draft} onDone={handleDone} />
        )}

      </div>
    </div>
  );
};

export default BotanistNewSubmission;
import SubmissionForm from "./SubmissionForm";

const ManualSubmission = ({ initialDraft = null, onDone }) => (
  <SubmissionForm mode="manual" initialDraft={initialDraft} onDone={onDone} />
);

export default ManualSubmission;

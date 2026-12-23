import SubmissionForm from "./SubmissionForm";

const AISubmission = ({ initialDraft = null, onDone }) => (
  <SubmissionForm mode="ai" initialDraft={initialDraft} onDone={onDone} />
);

export default AISubmission;

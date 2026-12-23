import axiosInstance from './api';

// POST /api/auth/login
export const loginApi = async (email, password) => {
  const response = await axiosInstance.post('/auth/login', {
    email,
    password,
  });
  return response.data;
};

// GET /api/auth/me  (JWT auto-attached by interceptor)
export const getMeApi = async () => {
  const response = await axiosInstance.get('/auth/me');
  return response.data;
};

// POST /api/auth/apply
export const applyAsBotanistApi = async (formData) => {
  const response = await axiosInstance.post('/auth/apply', formData);
  return response.data;
};

export const submissionApi = async (formData) => {
  const response = await axiosInstance.post('/submissions', formData);
  return response.data;
}

export const draftSubmissionApi = async (formData) => {
  const response = await axiosInstance.post('/submissions/draft', formData);
  return response.data;
}

// PUT /api/submissions/draft/:id  — update an existing draft (fields + add/remove images)
export const updateDraftApi = async (id, formData) => {
  const response = await axiosInstance.put(`/submissions/draft/${id}`, formData);
  return response.data;
};

// POST /api/submissions/:id/submit — submit a draft for review (same payload as the form)
export const submitDraftApi = async (id, formData) => {
  const response = await axiosInstance.post(`/submissions/${id}/submit`, formData);
  return response.data;
};

// DELETE /api/submissions/draft/:id
export const deleteDraftApi = async (id) => {
  const response = await axiosInstance.delete(`/submissions/draft/${id}`);
  return response.data;
};

// GET /api/submissions/:id — one of my submissions, with all images
export const getSubmissionByIdApi = async (id) => {
  const response = await axiosInstance.get(`/submissions/${id}`);
  return response.data;
};
export const getMySubmissionsApi = async () => {
    const response = await axiosInstance.get("/submissions/my");
    return response.data;
};

// =====================================================
// ADMIN VERIFICATION APIS
// =====================================================

// GET /api/submissions/admin/all?status=pending
export const getAllSubmissionsAdminApi = async (status = 'pending') => {
  const response = await axiosInstance.get(`/submissions/admin/all`, {
    params: { status },
  });
  return response.data;
};

// PUT /api/submissions/admin/approve/:id
export const approveSubmissionApi = async (id, comments = '') => {
  const response = await axiosInstance.put(`/submissions/admin/approve/${id}`, {
    comments,
  });
  return response.data;
};

// PUT /api/submissions/admin/reject/:id
// `details` is either a string (the reason) or { rejection_reason, reviewer_comments }.
// The old version wrapped it as { comments: details }, so the server never saw the reason.
export const rejectSubmissionApi = async (id, details = '') => {
  const body =
    typeof details === 'string'
      ? { rejection_reason: details }
      : { rejection_reason: details?.rejection_reason, reviewer_comments: details?.reviewer_comments };
  const response = await axiosInstance.put(`/submissions/admin/reject/${id}`, body);
  return response.data;
};
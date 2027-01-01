// // import React, { useState, useEffect } from 'react';
// // import { 
// //   MdSearch, 
// //   MdVisibility, 
// //   MdClose, 
// //   MdCalendarToday, 
// //   MdLocationOn, 
// //   MdPerson, 
// //   MdEco, 
// //   MdFeedback 
// // } from 'react-icons/md';
// // import { getMySubmissionsApi } from '../../../../../api/authApi';
// // import { BACKEND_URL } from '../../../../../api/api';

// // export default function MySubmissions() {
// //   const [submissions, setSubmissions] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [statusFilter, setStatusFilter] = useState('All');

// //   // Modal States
// //   const [selectedSubmission, setSelectedSubmission] = useState(null);
// //   const [activeImageIndex, setActiveImageIndex] = useState(0);

// //   useEffect(() => {
// //     fetchMySubmissions();
// //   }, []);

// //   const fetchMySubmissions = async () => {
// //     try {
// //       setLoading(true);
// //       const res = await getMySubmissionsApi();
// //       if (res.success || res.submissions) {
// //         setSubmissions(res.submissions || []);
// //       }
// //     } catch (err) {
// //       console.error('Error fetching submissions:', err);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Helper for image resolution
// //   const getImageUrl = (imagePath) => {
// //     if (!imagePath) return "/placeholder-plant.jpg";
// //     if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) return imagePath;
// //     if (imagePath.startsWith("/")) return `${BACKEND_URL}${imagePath}`;
// //     return `${BACKEND_URL}/${imagePath}`;
// //   };

// //   // Filter Logic
// //   const filteredSubmissions = submissions.filter((item) => {
// //     const matchesSearch = 
// //       (item.species || item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
// //       (item.family || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
// //       (`SUB-${item.id}`).toLowerCase().includes(searchTerm.toLowerCase());

// //     const matchesStatus = 
// //       statusFilter === 'All' || 
// //       (item.status || '').toLowerCase() === statusFilter.toLowerCase();

// //     return matchesSearch && matchesStatus;
// //   });

// //   // Count by Status
// //   const countByStatus = (status) => {
// //     if (status === 'All') return submissions.length;
// //     return submissions.filter((s) => (s.status || '').toLowerCase() === status.toLowerCase()).length;
// //   };

// //   const handleOpenDetails = (submission) => {
// //     setSelectedSubmission(submission);
// //     setActiveImageIndex(0);
// //   };

// //   const handleCloseModal = () => {
// //     setSelectedSubmission(null);
// //   };

// //   // Extract Image Gallery
// //   const rawImages = selectedSubmission?.image_url || selectedSubmission?.image || selectedSubmission?.images;
// //   const gallery = Array.isArray(rawImages) 
// //     ? rawImages 
// //     : [rawImages].filter(Boolean);

// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div>
// //         <h1 className="text-2xl font-bold text-gray-800">My Submissions</h1>
// //         <p className="text-sm text-gray-500">Track all your herbarium submissions and admin feedback</p>
// //       </div>

// //       {/* Filter Bar */}
// //       <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
// //         {/* Search Input */}
// //         <div className="relative w-full md:w-80">
// //           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
// //           <input
// //             type="text"
// //             placeholder="Search submissions..."
// //             value={searchTerm}
// //             onChange={(e) => setSearchTerm(e.target.value)}
// //             className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
// //           />
// //         </div>

// //         {/* Status Tabs */}
// //         <div className="flex flex-wrap items-center gap-2">
// //           {['All', 'Approved', 'Pending', 'Rejected', 'Draft'].map((status) => {
// //             const count = countByStatus(status);
// //             const isActive = statusFilter === status;
// //             return (
// //               <button
// //                 key={status}
// //                 onClick={() => setStatusFilter(status)}
// //                 className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
// //                   isActive
// //                     ? 'bg-emerald-600 text-white shadow-sm'
// //                     : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
// //                 }`}
// //               >
// //                 {status} ({count})
// //               </button>
// //             );
// //           })}
// //         </div>
// //       </div>

// //       {/* Table Container */}
// //       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
// //         <div className="overflow-x-auto">
// //           <table className="w-full text-left border-collapse">
// //             <thead>
// //               <tr className="bg-gray-50/50 border-b border-gray-100 text-[11px] font-bold text-gray-400 tracking-wider uppercase">
// //                 <th className="py-4 px-6">Submission ID</th>
// //                 <th className="py-4 px-6">Plant Name</th>
// //                 <th className="py-4 px-6">Family</th>
// //                 <th className="py-4 px-6">Date Submitted</th>
// //                 <th className="py-4 px-6">Status</th>
// //                 <th className="py-4 px-6">Feedback</th>
// //                 <th className="py-4 px-6 text-center">Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-gray-100 text-sm">
// //               {loading ? (
// //                 <tr>
// //                   <td colSpan="7" className="py-8 text-center text-gray-400">Loading submissions...</td>
// //                 </tr>
// //               ) : filteredSubmissions.length === 0 ? (
// //                 <tr>
// //                   <td colSpan="7" className="py-8 text-center text-gray-400">No submissions found.</td>
// //                 </tr>
// //               ) : (
// //                 filteredSubmissions.map((item) => (
// //                   <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
// //                     {/* Submission ID */}
// //                     <td className="py-4 px-6 font-mono text-xs font-semibold text-gray-600">
// //                       SUB-{String(item.id).padStart(4, '0')}
// //                     </td>

// //                     {/* Plant Name */}
// //                     <td className="py-4 px-6">
// //                       <p className="font-semibold italic text-gray-800">
// //                         {item.species || item.name || 'Unidentified'}
// //                       </p>
// //                       {item.author && <p className="text-xs text-gray-400 font-normal">{item.author}</p>}
// //                     </td>

// //                     {/* Family */}
// //                     <td className="py-4 px-6 text-gray-600 font-medium">
// //                       {item.family || '—'}
// //                     </td>

// //                     {/* Date Submitted */}
// //                     <td className="py-4 px-6 text-gray-500 text-xs">
// //                       {item.created_at ? new Date(item.created_at).toISOString().split('T')[0] : '—'}
// //                     </td>

// //                     {/* Status Badge */}
// //                     <td className="py-4 px-6">
// //                       <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
// //                         item.status?.toLowerCase() === 'approved' 
// //                           ? 'bg-emerald-100/70 text-emerald-700'
// //                           : item.status?.toLowerCase() === 'rejected'
// //                           ? 'bg-rose-100/70 text-rose-700'
// //                           : item.status?.toLowerCase() === 'revision'
// //                           ? 'bg-amber-100/70 text-amber-700'
// //                           : 'bg-slate-100 text-slate-600'
// //                       }`}>
// //                         {item.status || 'Pending'}
// //                       </span>
// //                     </td>

// //                     {/* Feedback */}
// //                     <td className="py-4 px-6 text-xs text-gray-500 max-w-xs truncate">
// //                       {item.reviewer_comments || item.feedback || '—'}
// //                     </td>

// //                     {/* Actions */}
// //                     <td className="py-4 px-6 text-center">
// //                       <button
// //                         onClick={() => handleOpenDetails(item)}
// //                         className="p-2 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors cursor-pointer"
// //                         title="View Submission Details"
// //                       >
// //                         <MdVisibility size={18} />
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>

// //         {/* Footer */}
// //         <div className="p-4 border-t border-gray-100 text-xs text-gray-400 flex justify-between items-center">
// //           <span>Showing {filteredSubmissions.length} of {submissions.length} submissions</span>
// //         </div>
// //       </div>

// //      {/* --- ENHANCED SUBMISSION DETAILS POPUP MODAL --- */}
// // {selectedSubmission && (
// //   <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
// //     <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-gray-100 relative p-6 space-y-6">
      
// //       {/* Modal Header */}
// //       <div className="flex items-start justify-between border-b border-gray-100 pb-4">
// //         <div>
// //           <div className="flex items-center gap-2 mb-1">
// //             <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-md">
// //               SUB-{String(selectedSubmission.id).padStart(4, '0')}
// //             </span>
// //             <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
// //               selectedSubmission.status?.toLowerCase() === 'approved' 
// //                 ? 'bg-emerald-100 text-emerald-700'
// //                 : selectedSubmission.status?.toLowerCase() === 'rejected'
// //                 ? 'bg-rose-100 text-rose-700'
// //                 : selectedSubmission.status?.toLowerCase() === 'revision'
// //                 ? 'bg-amber-100 text-amber-700'
// //                 : 'bg-slate-100 text-slate-600'
// //             }`}>
// //               {selectedSubmission.status || 'Pending'}
// //             </span>
// //           </div>
// //           <h2 className="text-2xl font-bold italic text-gray-800">
// //             {selectedSubmission.name || selectedSubmission.species || 'N/A'}
// //           </h2>
// //         </div>
        
// //         <button
// //           onClick={handleCloseModal}
// //           className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
// //         >
// //           <MdClose size={22} />
// //         </button>
// //       </div>

// //       {/* Full Aspect Ratio Image Container */}
// //       <div className="space-y-3">
// //         <div className="w-full bg-amber-50 rounded-2xl overflow-hidden border border-gray-200 flex items-center justify-center min-h-[300px] max-h-[500px]">
// //           <img
// //             src={getImageUrl(gallery[activeImageIndex])}
// //             alt={selectedSubmission.name || 'Plant specimen'}
// //             className="w-full h-auto max-h-[500px] object-contain"
// //             onError={(e) => {
// //               e.target.onerror = null;
// //               e.target.src = "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=800&auto=format&fit=crop";
// //             }}
// //           />
// //         </div>

// //         {/* Gallery Thumbnails */}
// //         {gallery.length > 1 && (
// //           <div className="flex gap-2 overflow-x-auto pb-1">
// //             {gallery.map((img, idx) => (
// //               <button
// //                 key={idx}
// //                 onClick={() => setActiveImageIndex(idx)}
// //                 className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
// //                   activeImageIndex === idx ? 'border-emerald-600 ring-2 ring-emerald-600/20' : 'border-transparent opacity-60 hover:opacity-100'
// //                 }`}
// //               >
// //                 <img src={getImageUrl(img)} alt="" className="w-full h-full object-cover" />
// //               </button>
// //             ))}
// //           </div>
// //         )}
// //       </div>

// //       {/* All Form Fields Section Grid */}
// //       <div className="space-y-4">
        
// //         {/* Section 1: Taxonomy & Identification */}
// //         <div>
// //           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Taxonomy & Identification</h3>
// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Plant Name</span>
// //               <span className="text-xs font-semibold text-gray-800 italic">{selectedSubmission.name || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Family</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.family || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Location Code</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.location_code || 'N/A'}</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Section 2: Collection Details */}
// //         <div>
// //           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Collection Information</h3>
// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Collection No.</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.collection_no || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Collector Name</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.collector_name || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Collection Date</span>
// //               <span className="text-xs font-semibold text-gray-800">
// //                 {selectedSubmission.collection_date 
// //                   ? new Date(selectedSubmission.collection_date).toLocaleDateString() 
// //                   : 'N/A'}
// //               </span>
// //             </div>
// //             <div className="sm:col-span-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Group Members</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.collection_group_members || 'N/A'}</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Section 3: Botanical Characteristics */}
// //         <div>
// //           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Botanical Characteristics</h3>
// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Habit</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.habit || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Flower Color</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.flower_color || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Habitat</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.habitat || 'N/A'}</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Section 4: Location & Geography */}
// //         <div>
// //           <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Location & Coordinates</h3>
// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
// //             <div className="sm:col-span-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Locality</span>
// //               <span className="text-xs font-semibold text-gray-800">{selectedSubmission.locality || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Latitude</span>
// //               <span className="text-xs font-mono font-semibold text-gray-800">{selectedSubmission.latitude || 'N/A'}</span>
// //             </div>
// //             <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100">
// //               <span className="text-[10px] font-bold text-gray-400 uppercase block">Longitude</span>
// //               <span className="text-xs font-mono font-semibold text-gray-800">{selectedSubmission.longitude || 'N/A'}</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Section 5: Admin Feedback (If Any) */}
// //         {(selectedSubmission.reviewer_comments || selectedSubmission.feedback) && (
// //           <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 space-y-1">
// //             <div className="flex items-center gap-1.5 text-amber-800 font-bold text-xs">
// //               <MdFeedback size={16} />
// //               <span>Admin Feedback / Reviewer Notes</span>
// //             </div>
// //             <p className="text-xs text-amber-900 leading-relaxed">
// //               {selectedSubmission.reviewer_comments || selectedSubmission.feedback}
// //             </p>
// //           </div>
// //         )}

// //       </div>

// //       {/* Modal Footer */}
// //       <div className="pt-2 flex justify-end border-t border-gray-100">
// //         <button
// //           onClick={handleCloseModal}
// //           className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl transition-colors cursor-pointer"
// //         >
// //           Close
// //         </button>
// //       </div>

// //     </div>
// //   </div>
// // )}
// //     </div>
// //   );
// // }




// import React, { useEffect, useMemo, useState } from "react";
// import {
//   MdSearch,
//   MdVisibility,
//   MdClose,
//   MdEdit,
//   MdDelete,
//   MdSave,
//   MdUploadFile,
//   MdFeedback,
//   MdImage
// } from "react-icons/md";

// import {
//   getMySubmissionsApi,
//   updateDraftApi,
//   deleteDraftApi
// } from "../../../../../api/authApi";

// import { BACKEND_URL } from "../../../../../api/api";

// const PLACEHOLDER_IMAGE = "/placeholder-plant.jpg";

// const EMPTY_FORM = {
//   name: "",
//   species: "",
//   family: "",
//   altitude: "",
//   collection_no: "",
//   location_code: "",
//   locality: "",
//   habitat: "",
//   habit: "",
//   flower_color: "",
//   collector_name: "",
//   collection_group_members: "",
//   collection_date: "",
//   latitude: "",
//   longitude: ""
// };

// const getStatus = (submission) =>
//   String(submission?.status || "pending").toLowerCase();

// const getSubmissionImages = (submission) => {
//   if (Array.isArray(submission?.images) && submission.images.length) {
//     return submission.images;
//   }

//   if (submission?.image_url) {
//     return [submission.image_url];
//   }

//   if (submission?.image) {
//     return [submission.image];
//   }

//   return [];
// };

// const getImageUrl = (image) => {
//   if (!image) return PLACEHOLDER_IMAGE;

//   // R2 API responses may return image objects rather than strings.
//   const imagePath =
//     typeof image === "string"
//       ? image
//       : image.image_url || image.public_url || image.url || "";

//   if (!imagePath) return PLACEHOLDER_IMAGE;

//   if (/^https?:\/\//i.test(imagePath)) {
//     return imagePath;
//   }

//   if (imagePath.startsWith("/")) {
//     return `${BACKEND_URL}${imagePath}`;
//   }

//   return `${BACKEND_URL}/${imagePath}`;
// };

// const getImageId = (image) => {
//   if (!image || typeof image !== "object") return null;
//   return image.id ?? null;
// };

// const formatDate = (date) => {
//   if (!date) return "—";

//   // Avoid toISOString() because it can shift the displayed date
//   // depending on the browser's timezone.
//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) {
//     return String(date).split("T")[0];
//   }

//   return parsed.toLocaleDateString();
// };

// const getDateInputValue = (date) => {
//   if (!date) return "";

//   // MySQL DATE values commonly arrive as YYYY-MM-DD.
//   if (/^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
//     return String(date);
//   }

//   const parsed = new Date(date);

//   if (Number.isNaN(parsed.getTime())) return "";

//   const year = parsed.getFullYear();
//   const month = String(parsed.getMonth() + 1).padStart(2, "0");
//   const day = String(parsed.getDate()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// };

// const getInitialFormValues = (submission) => ({
//   name: submission?.name || "",
//   species: submission?.species || "",
//   family: submission?.family || "",
//   altitude: submission?.altitude || "",
//   collection_no: submission?.collection_no || "",
//   location_code: submission?.location_code || "",
//   locality: submission?.locality || "",
//   habitat: submission?.habitat || "",
//   habit: submission?.habit || "",
//   flower_color: submission?.flower_color || "",
//   collector_name: submission?.collector_name || "",
//   collection_group_members:
//     submission?.collection_group_members ||
//     submission?.collector_group_members ||
//     "",
//   collection_date: getDateInputValue(submission?.collection_date),
//   latitude: submission?.latitude ?? "",
//   longitude: submission?.longitude ?? ""
// });

// const StatusBadge = ({ status }) => {
//   const normalizedStatus = String(status || "pending").toLowerCase();

//   const styles = {
//     approved: "bg-emerald-100 text-emerald-700",
//     rejected: "bg-rose-100 text-rose-700",
//     pending: "bg-blue-100 text-blue-700",
//     draft: "bg-amber-100 text-amber-700"
//   };

//   return (
//     <span
//       className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
//         styles[normalizedStatus] || "bg-slate-100 text-slate-600"
//       }`}
//     >
//       {normalizedStatus}
//     </span>
//   );
// };

// const FormField = ({
//   label,
//   name,
//   value,
//   onChange,
//   type = "text",
//   placeholder = "",
//   required = false
// }) => (
//   <label className="block">
//     <span className="block text-xs font-semibold text-gray-600 mb-1.5">
//       {label}
//       {required && <span className="text-rose-500 ml-1">*</span>}
//     </span>

//     <input
//       type={type}
//       name={name}
//       value={value ?? ""}
//       onChange={onChange}
//       placeholder={placeholder}
//       required={required}
//       className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
//     />
//   </label>
// );

// export default function MySubmissions() {
//   const [submissions, setSubmissions] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All");

//   // Details modal
//   const [selectedSubmission, setSelectedSubmission] = useState(null);
//   const [activeImageIndex, setActiveImageIndex] = useState(0);

//   // Edit modal
//   const [editingSubmission, setEditingSubmission] = useState(null);
//   const [editForm, setEditForm] = useState(EMPTY_FORM);
//   const [retainedImages, setRetainedImages] = useState([]);
//   const [newImages, setNewImages] = useState([]);
//   const [editLoading, setEditLoading] = useState(false);

//   // Action feedback
//   const [actionLoadingId, setActionLoadingId] = useState(null);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");

//   useEffect(() => {
//     fetchMySubmissions();
//   }, []);

//   const fetchMySubmissions = async () => {
//     try {
//       setLoading(true);
//       setErrorMessage("");

//       const res = await getMySubmissionsApi();

//       if (res?.success || Array.isArray(res?.submissions)) {
//         setSubmissions(res.submissions || []);
//       } else {
//         setSubmissions([]);
//       }
//     } catch (error) {
//       console.error("Error fetching submissions:", error);
//       setErrorMessage(
//         error.response?.data?.message ||
//           "Unable to load your submissions."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filteredSubmissions = useMemo(() => {
//     return submissions.filter((item) => {
//       const search = searchTerm.toLowerCase();

//       const matchesSearch =
//         String(item.species || item.name || "")
//           .toLowerCase()
//           .includes(search) ||
//         String(item.family || "")
//           .toLowerCase()
//           .includes(search) ||
//         `sub-${item.id}`.toLowerCase().includes(search);

//       const matchesStatus =
//         statusFilter === "All" ||
//         getStatus(item) === statusFilter.toLowerCase();

//       return matchesSearch && matchesStatus;
//     });
//   }, [submissions, searchTerm, statusFilter]);

//   const countByStatus = (status) => {
//     if (status === "All") return submissions.length;

//     return submissions.filter(
//       (item) => getStatus(item) === status.toLowerCase()
//     ).length;
//   };

//   // -----------------------------------------------------
//   // DETAILS MODAL
//   // -----------------------------------------------------

//   const handleOpenDetails = (submission) => {
//     setSelectedSubmission(submission);
//     setActiveImageIndex(0);
//   };

//   const handleCloseDetails = () => {
//     setSelectedSubmission(null);
//     setActiveImageIndex(0);
//   };

//   const detailsGallery = getSubmissionImages(selectedSubmission);

//   // -----------------------------------------------------
//   // EDIT DRAFT
//   // -----------------------------------------------------

//   const handleOpenEdit = (submission) => {
//     if (getStatus(submission) !== "draft") {
//       setErrorMessage("Only draft submissions can be edited.");
//       return;
//     }

//     const images = getSubmissionImages(submission);

//     setEditingSubmission(submission);
//     setEditForm(getInitialFormValues(submission));
//     setRetainedImages(images);
//     setNewImages([]);
//     setErrorMessage("");
//     setSuccessMessage("");

//     // Close details modal if it was open.
//     setSelectedSubmission(null);
//   };

//   const handleCloseEdit = () => {
//     if (editLoading) return;

//     setEditingSubmission(null);
//     setEditForm(EMPTY_FORM);
//     setRetainedImages([]);
//     setNewImages([]);
//   };

//   const handleEditFieldChange = (event) => {
//     const { name, value } = event.target;

//     setEditForm((previous) => ({
//       ...previous,
//       [name]: value
//     }));
//   };

//   const handleNewImagesChange = (event) => {
//     const selectedFiles = Array.from(event.target.files || []);

//     if (!selectedFiles.length) return;

//     const isAiSubmission =
//       Boolean(editingSubmission?.ai_identified);

//     const maximumFiles = isAiSubmission ? 1 : 5;

//     const availableSlots = Math.max(
//       0,
//       maximumFiles - retainedImages.length
//     );

//     if (selectedFiles.length > availableSlots) {
//       setErrorMessage(
//         `You can add a maximum of ${maximumFiles} image(s) for this submission.`
//       );

//       event.target.value = "";
//       return;
//     }

//     const invalidFile = selectedFiles.find(
//       (file) =>
//         !["image/jpeg", "image/png", "image/webp"].includes(file.type)
//     );

//     if (invalidFile) {
//       setErrorMessage("Only JPG, PNG, and WEBP images are allowed.");
//       event.target.value = "";
//       return;
//     }

//     const oversizedFile = selectedFiles.find(
//       (file) => file.size > 5 * 1024 * 1024
//     );

//     if (oversizedFile) {
//       setErrorMessage("Each image must be 5 MB or smaller.");
//       event.target.value = "";
//       return;
//     }

//     setErrorMessage("");
//     setNewImages((previous) => [...previous, ...selectedFiles]);

//     // Allows selecting the same file again after removing it.
//     event.target.value = "";
//   };

//   const handleRemoveExistingImage = (imageToRemove) => {
//     setRetainedImages((previous) =>
//       previous.filter((image) => image !== imageToRemove)
//     );
//   };

//   const handleRemoveNewImage = (indexToRemove) => {
//     setNewImages((previous) =>
//       previous.filter((_, index) => index !== indexToRemove)
//     );
//   };

//   const handleSaveDraft = async (targetStatus = "draft") => {
//     if (!editingSubmission) return;

//     if (!editForm.name.trim() && !editForm.species.trim()) {
//       setErrorMessage("Please provide a plant name or species.");
//       return;
//     }

//     const isAiSubmission =
//       Boolean(editingSubmission.ai_identified);

//     const totalImages = retainedImages.length + newImages.length;

//     if (isAiSubmission && totalImages > 1) {
//       setErrorMessage("AI submissions can contain only one image.");
//       return;
//     }

//     if (!isAiSubmission && totalImages > 5) {
//       setErrorMessage("Manual submissions can contain a maximum of five images.");
//       return;
//     }

//     try {
//       setEditLoading(true);
//       setErrorMessage("");
//       setSuccessMessage("");

//       const formData = new FormData();

//       Object.entries(editForm).forEach(([key, value]) => {
//         formData.append(key, value ?? "");
//       });

//       // Tell the controller which existing R2 image records to retain.
//       const existingImageIds = retainedImages
//         .map(getImageId)
//         .filter((id) => id !== null);

//       formData.append(
//         "existingImageIds",
//         JSON.stringify(existingImageIds)
//       );

//       // The update controller can use this to keep the submission
//       // as a draft or move it to pending.
//       formData.append("targetStatus", targetStatus);

//       // Preserve the AI/manual submission type.
//       formData.append(
//         "ai_identified",
//         isAiSubmission ? "true" : "false"
//       );

//       // Match your Multer route field names:
//       // AI = image, Manual = images.
//       if (isAiSubmission) {
//         if (newImages[0]) {
//           formData.append("image", newImages[0]);
//         }
//       } else {
//         newImages.forEach((file) => {
//           formData.append("images", file);
//         });
//       }

//       const response = await updateDraftApi(
//         editingSubmission.id,
//         formData
//       );

//       if (response?.success === false) {
//         throw new Error(response.message || "Could not update the draft.");
//       }

//       setSuccessMessage(
//         targetStatus === "pending"
//           ? "Draft submitted for review successfully."
//           : "Draft updated successfully."
//       );

//       setEditingSubmission(null);
//       setEditForm(EMPTY_FORM);
//       setRetainedImages([]);
//       setNewImages([]);

//       await fetchMySubmissions();
//     } catch (error) {
//       console.error("Error updating draft:", error);

//       setErrorMessage(
//         error.response?.data?.message ||
//           error.message ||
//           "Failed to update the draft."
//       );
//     } finally {
//       setEditLoading(false);
//     }
//   };

//   // -----------------------------------------------------
//   // DELETE DRAFT
//   // -----------------------------------------------------

//   const handleDeleteDraft = async (submission) => {
//     if (getStatus(submission) !== "draft") {
//       setErrorMessage("Only draft submissions can be deleted.");
//       return;
//     }

//     const confirmed = window.confirm(
//       `Are you sure you want to delete SUB-${String(
//         submission.id
//       ).padStart(4, "0")}? This action cannot be undone.`
//     );

//     if (!confirmed) return;

//     try {
//       setActionLoadingId(submission.id);
//       setErrorMessage("");
//       setSuccessMessage("");

//       const response = await deleteDraftApi(submission.id);

//       if (response?.success === false) {
//         throw new Error(response.message || "Could not delete the draft.");
//       }

//       setSuccessMessage("Draft deleted successfully.");

//       if (selectedSubmission?.id === submission.id) {
//         setSelectedSubmission(null);
//       }

//       await fetchMySubmissions();
//     } catch (error) {
//       console.error("Error deleting draft:", error);

//       setErrorMessage(
//         error.response?.data?.message ||
//           error.message ||
//           "Failed to delete the draft."
//       );
//     } finally {
//       setActionLoadingId(null);
//     }
//   };

//   // -----------------------------------------------------
//   // REUSABLE FIELD DISPLAY
//   // -----------------------------------------------------

//   const DetailField = ({ label, value, className = "" }) => (
//     <div
//       className={`bg-gray-50 p-3 rounded-2xl border border-gray-100 ${className}`}
//     >
//       <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">
//         {label}
//       </span>

//       <span className="text-xs font-semibold text-gray-800 break-words">
//         {value || "N/A"}
//       </span>
//     </div>
//   );

//   // -----------------------------------------------------
//   // RENDER
//   // -----------------------------------------------------

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-gray-800">
//           My Submissions
//         </h1>

//         <p className="text-sm text-gray-500">
//           Track your herbarium submissions, edit drafts, and review admin feedback.
//         </p>
//       </div>

//       {/* Feedback messages */}
//       {errorMessage && (
//         <div className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
//           <span>{errorMessage}</span>

//           <button
//             type="button"
//             onClick={() => setErrorMessage("")}
//             className="shrink-0"
//             aria-label="Dismiss error"
//           >
//             <MdClose size={18} />
//           </button>
//         </div>
//       )}

//       {successMessage && (
//         <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
//           <span>{successMessage}</span>

//           <button
//             type="button"
//             onClick={() => setSuccessMessage("")}
//             className="shrink-0"
//             aria-label="Dismiss success message"
//           >
//             <MdClose size={18} />
//           </button>
//         </div>
//       )}

//       {/* Filter Bar */}
//       <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
//         <div className="relative w-full md:w-80">
//           <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

//           <input
//             type="text"
//             placeholder="Search submissions..."
//             value={searchTerm}
//             onChange={(event) => setSearchTerm(event.target.value)}
//             className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           {["All", "Approved", "Pending", "Rejected", "Draft"].map(
//             (status) => {
//               const count = countByStatus(status);
//               const isActive = statusFilter === status;

//               return (
//                 <button
//                   key={status}
//                   type="button"
//                   onClick={() => setStatusFilter(status)}
//                   className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
//                     isActive
//                       ? "bg-emerald-600 text-white shadow-sm"
//                       : "bg-gray-100 text-gray-600 hover:bg-gray-200"
//                   }`}
//                 >
//                   {status} ({count})
//                 </button>
//               );
//             }
//           )}
//         </div>
//       </div>

//       {/* Submissions Table */}
//       <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="bg-gray-50/50 border-b border-gray-100 text-[11px] font-bold text-gray-400 tracking-wider uppercase">
//                 <th className="py-4 px-6">Submission ID</th>
//                 <th className="py-4 px-6">Plant Name</th>
//                 <th className="py-4 px-6">Family</th>
//                 <th className="py-4 px-6">Date Submitted</th>
//                 <th className="py-4 px-6">Status</th>
//                 <th className="py-4 px-6">Feedback</th>
//                 <th className="py-4 px-6 text-center">Actions</th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-gray-100 text-sm">
//               {loading ? (
//                 <tr>
//                   <td
//                     colSpan="7"
//                     className="py-8 text-center text-gray-400"
//                   >
//                     Loading submissions...
//                   </td>
//                 </tr>
//               ) : filteredSubmissions.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan="7"
//                     className="py-8 text-center text-gray-400"
//                   >
//                     No submissions found.
//                   </td>
//                 </tr>
//               ) : (
//                 filteredSubmissions.map((item) => {
//                   const isDraft = getStatus(item) === "draft";
//                   const isDeleting = actionLoadingId === item.id;

//                   return (
//                     <tr
//                       key={item.id}
//                       className="hover:bg-gray-50/60 transition-colors"
//                     >
//                       <td className="py-4 px-6 font-mono text-xs font-semibold text-gray-600">
//                         SUB-{String(item.id).padStart(4, "0")}
//                       </td>

//                       <td className="py-4 px-6">
//                         <p className="font-semibold italic text-gray-800">
//                           {item.species || item.name || "Unidentified"}
//                         </p>

//                         {item.author && (
//                           <p className="text-xs text-gray-400 font-normal">
//                             {item.author}
//                           </p>
//                         )}
//                       </td>

//                       <td className="py-4 px-6 text-gray-600 font-medium">
//                         {item.family || "—"}
//                       </td>

//                       <td className="py-4 px-6 text-gray-500 text-xs">
//                         {formatDate(item.created_at)}
//                       </td>

//                       <td className="py-4 px-6">
//                         <StatusBadge status={item.status} />
//                       </td>

//                       <td className="py-4 px-6 text-xs text-gray-500 max-w-xs">
//                         <p className="truncate">
//                           {item.rejection_reason ||
//                             item.reviewer_comments ||
//                             item.feedback ||
//                             "—"}
//                         </p>
//                       </td>

//                       {/* Actions */}
//                       <td className="py-4 px-6">
//                         <div className="flex items-center justify-center gap-1.5">
//                           {/* Show Details: available for all statuses */}
//                           <button
//                             type="button"
//                             onClick={() => handleOpenDetails(item)}
//                             className="p-2 text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors"
//                             title="Show Details"
//                           >
//                             <MdVisibility size={18} />
//                           </button>

//                           {/* Edit and Delete: draft only */}
//                           {isDraft && (
//                             <>
//                               <button
//                                 type="button"
//                                 onClick={() => handleOpenEdit(item)}
//                                 className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition-colors"
//                                 title="Edit Draft"
//                               >
//                                 <MdEdit size={18} />
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() => handleDeleteDraft(item)}
//                                 disabled={isDeleting}
//                                 className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors disabled:opacity-40"
//                                 title="Delete Draft"
//                               >
//                                 {isDeleting ? (
//                                   <span className="block w-[18px] h-[18px] border-2 border-rose-300 border-t-rose-600 rounded-full animate-spin" />
//                                 ) : (
//                                   <MdDelete size={18} />
//                                 )}
//                               </button>
//                             </>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>

//         <div className="p-4 border-t border-gray-100 text-xs text-gray-400 flex justify-between items-center">
//           <span>
//             Showing {filteredSubmissions.length} of {submissions.length} submissions
//           </span>

//           <button
//             type="button"
//             onClick={fetchMySubmissions}
//             disabled={loading}
//             className="text-emerald-700 font-semibold hover:text-emerald-900 disabled:opacity-50"
//           >
//             Refresh
//           </button>
//         </div>
//       </div>

//       {/* ================================================= */}
//       {/* DETAILS MODAL */}
//       {/* ================================================= */}

//       {selectedSubmission && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//           <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-gray-100 relative p-6 space-y-6">
//             {/* Modal Header */}
//             <div className="flex items-start justify-between border-b border-gray-100 pb-4">
//               <div>
//                 <div className="flex items-center gap-2 mb-2">
//                   <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-md">
//                     SUB-{String(selectedSubmission.id).padStart(4, "0")}
//                   </span>

//                   <StatusBadge status={selectedSubmission.status} />
//                 </div>

//                 <h2 className="text-2xl font-bold italic text-gray-800">
//                   {selectedSubmission.name ||
//                     selectedSubmission.species ||
//                     "N/A"}
//                 </h2>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleCloseDetails}
//                 className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full"
//                 aria-label="Close details"
//               >
//                 <MdClose size={22} />
//               </button>
//             </div>

//             {/* Image Gallery */}
//             <div className="space-y-3">
//               <div className="w-full bg-amber-50 rounded-2xl overflow-hidden border border-gray-200 flex items-center justify-center min-h-[250px] max-h-[500px]">
//                 {detailsGallery.length > 0 ? (
//                   <img
//                     src={getImageUrl(detailsGallery[activeImageIndex])}
//                     alt={selectedSubmission.name || "Plant specimen"}
//                     className="w-full h-auto max-h-[500px] object-contain"
//                     onError={(event) => {
//                       event.currentTarget.onerror = null;
//                       event.currentTarget.src = PLACEHOLDER_IMAGE;
//                     }}
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center gap-2 py-12 text-gray-400">
//                     <MdImage size={42} />
//                     <span className="text-sm">No specimen image available</span>
//                   </div>
//                 )}
//               </div>

//               {detailsGallery.length > 1 && (
//                 <div className="flex gap-2 overflow-x-auto pb-1">
//                   {detailsGallery.map((image, index) => (
//                     <button
//                       key={getImageId(image) ?? index}
//                       type="button"
//                       onClick={() => setActiveImageIndex(index)}
//                       className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 ${
//                         activeImageIndex === index
//                           ? "border-emerald-600 ring-2 ring-emerald-600/20"
//                           : "border-transparent opacity-60 hover:opacity-100"
//                       }`}
//                     >
//                       <img
//                         src={getImageUrl(image)}
//                         alt={`Specimen ${index + 1}`}
//                         className="w-full h-full object-cover"
//                       />
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Taxonomy */}
//             <section>
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
//                 Taxonomy & Identification
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                 <DetailField
//                   label="Plant Name"
//                   value={selectedSubmission.name || selectedSubmission.species}
//                 />

//                 <DetailField
//                   label="Species"
//                   value={selectedSubmission.species}
//                 />

//                 <DetailField
//                   label="Family"
//                   value={selectedSubmission.family}
//                 />

//                 <DetailField
//                   label="Location Code"
//                   value={selectedSubmission.location_code}
//                 />

//                 <DetailField
//                   label="Altitude"
//                   value={selectedSubmission.altitude}
//                 />

//                 <DetailField
//                   label="Collection Number"
//                   value={selectedSubmission.collection_no}
//                 />
//               </div>
//             </section>

//             {/* Collection Information */}
//             <section>
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
//                 Collection Information
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                 <DetailField
//                   label="Collector Name"
//                   value={selectedSubmission.collector_name}
//                 />

//                 <DetailField
//                   label="Collection Date"
//                   value={formatDate(selectedSubmission.collection_date)}
//                 />

//                 <DetailField
//                   label="Group Members"
//                   value={
//                     selectedSubmission.collection_group_members ||
//                     selectedSubmission.collector_group_members
//                   }
//                   className="sm:col-span-3"
//                 />
//               </div>
//             </section>

//             {/* Botanical Characteristics */}
//             <section>
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
//                 Botanical Characteristics
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                 <DetailField
//                   label="Habit"
//                   value={selectedSubmission.habit}
//                 />

//                 <DetailField
//                   label="Flower Color"
//                   value={selectedSubmission.flower_color}
//                 />

//                 <DetailField
//                   label="Habitat"
//                   value={selectedSubmission.habitat}
//                 />
//               </div>
//             </section>

//             {/* Location */}
//             <section>
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
//                 Location & Coordinates
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//                 <DetailField
//                   label="Locality"
//                   value={
//                     selectedSubmission.locality ||
//                     selectedSubmission.location_code
//                   }
//                   className="sm:col-span-3"
//                 />

//                 <DetailField
//                   label="Latitude"
//                   value={selectedSubmission.latitude}
//                 />

//                 <DetailField
//                   label="Longitude"
//                   value={selectedSubmission.longitude}
//                 />
//               </div>
//             </section>

//             {/* Reviewer Feedback */}
//             {(selectedSubmission.rejection_reason ||
//               selectedSubmission.reviewer_comments ||
//               selectedSubmission.feedback) && (
//               <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 space-y-1">
//                 <div className="flex items-center gap-1.5 text-amber-800 font-bold text-xs">
//                   <MdFeedback size={16} />
//                   <span>Admin Feedback / Reviewer Notes</span>
//                 </div>

//                 <p className="text-xs text-amber-900 leading-relaxed">
//                   {selectedSubmission.rejection_reason ||
//                     selectedSubmission.reviewer_comments ||
//                     selectedSubmission.feedback}
//                 </p>
//               </div>
//             )}

//             {/* Footer */}
//             <div className="pt-3 flex flex-wrap justify-between gap-3 border-t border-gray-100">
//               {getStatus(selectedSubmission) === "draft" && (
//                 <div className="flex gap-2">
//                   <button
//                     type="button"
//                     onClick={() => handleOpenEdit(selectedSubmission)}
//                     className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-xs rounded-xl"
//                   >
//                     <MdEdit size={16} />
//                     Edit Draft
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => handleDeleteDraft(selectedSubmission)}
//                     className="inline-flex items-center gap-2 px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs rounded-xl"
//                   >
//                     <MdDelete size={16} />
//                     Delete Draft
//                   </button>
//                 </div>
//               )}

//               <button
//                 type="button"
//                 onClick={handleCloseDetails}
//                 className="ml-auto px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ================================================= */}
//       {/* EDIT DRAFT MODAL */}
//       {/* ================================================= */}

//       {editingSubmission && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//           <form
//             onSubmit={(event) => {
//               event.preventDefault();
//               handleSaveDraft("draft");
//             }}
//             className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-6"
//           >
//             {/* Edit Header */}
//             <div className="flex items-start justify-between border-b border-gray-100 pb-4">
//               <div>
//                 <span className="text-xs font-mono font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md">
//                   SUB-{String(editingSubmission.id).padStart(4, "0")}
//                 </span>

//                 <h2 className="text-xl font-bold text-gray-800 mt-2">
//                   Edit Draft Submission
//                 </h2>

//                 <p className="text-xs text-gray-500 mt-1">
//                   Update the information and save your existing draft.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleCloseEdit}
//                 disabled={editLoading}
//                 className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full disabled:opacity-50"
//                 aria-label="Close edit modal"
//               >
//                 <MdClose size={22} />
//               </button>
//             </div>

//             {/* Taxonomy Fields */}
//             <section className="space-y-3">
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
//                 Taxonomy & Identification
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <FormField
//                   label="Plant Name"
//                   name="name"
//                   value={editForm.name}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Species"
//                   name="species"
//                   value={editForm.species}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Family"
//                   name="family"
//                   value={editForm.family}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Altitude"
//                   name="altitude"
//                   value={editForm.altitude}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Collection Number"
//                   name="collection_no"
//                   value={editForm.collection_no}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Location Code"
//                   name="location_code"
//                   value={editForm.location_code}
//                   onChange={handleEditFieldChange}
//                 />
//               </div>
//             </section>

//             {/* Collection Fields */}
//             <section className="space-y-3">
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
//                 Collection Information
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <FormField
//                   label="Collector Name"
//                   name="collector_name"
//                   value={editForm.collector_name}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Collection Date"
//                   name="collection_date"
//                   type="date"
//                   value={editForm.collection_date}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Group Members"
//                   name="collection_group_members"
//                   value={editForm.collection_group_members}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Locality"
//                   name="locality"
//                   value={editForm.locality}
//                   onChange={handleEditFieldChange}
//                 />
//               </div>
//             </section>

//             {/* Botanical Fields */}
//             <section className="space-y-3">
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
//                 Botanical Characteristics
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <FormField
//                   label="Habit"
//                   name="habit"
//                   value={editForm.habit}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Flower Color"
//                   name="flower_color"
//                   value={editForm.flower_color}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Habitat"
//                   name="habitat"
//                   value={editForm.habitat}
//                   onChange={handleEditFieldChange}
//                 />
//               </div>
//             </section>

//             {/* Coordinates */}
//             <section className="space-y-3">
//               <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
//                 Location Coordinates
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <FormField
//                   label="Latitude"
//                   name="latitude"
//                   value={editForm.latitude}
//                   onChange={handleEditFieldChange}
//                 />

//                 <FormField
//                   label="Longitude"
//                   name="longitude"
//                   value={editForm.longitude}
//                   onChange={handleEditFieldChange}
//                 />
//               </div>
//             </section>

//             {/* Existing Images */}
//             <section className="space-y-3">
//               <div>
//                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
//                   Existing Specimen Images
//                 </h3>

//                 <p className="text-xs text-gray-500 mt-1">
//                   Remove an image only if you want it deleted from this submission.
//                 </p>
//               </div>

//               {retainedImages.length > 0 ? (
//                 <div className="flex flex-wrap gap-3">
//                   {retainedImages.map((image, index) => (
//                     <div
//                       key={getImageId(image) ?? index}
//                       className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200"
//                     >
//                       <img
//                         src={getImageUrl(image)}
//                         alt={`Existing specimen ${index + 1}`}
//                         className="w-full h-full object-cover"
//                       />

//                       <button
//                         type="button"
//                         onClick={() => handleRemoveExistingImage(image)}
//                         disabled={editLoading}
//                         title="Remove existing image"
//                         className="absolute top-1 right-1 p-1 rounded-full bg-rose-600 text-white hover:bg-rose-700"
//                       >
//                         <MdClose size={15} />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-xs text-gray-400">
//                   No existing images retained.
//                 </p>
//               )}
//             </section>

//             {/* New Images */}
//             <section className="space-y-3">
//               <div>
//                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
//                   Add New Images
//                 </h3>

//                 <p className="text-xs text-gray-500 mt-1">
//                   {editingSubmission.ai_identified
//                     ? "AI submissions support one image."
//                     : "Manual submissions support up to five images."}
//                   {" "}Maximum file size: 5 MB per image.
//                 </p>
//               </div>

//               <label className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-gray-200 rounded-2xl text-sm text-gray-500 hover:border-emerald-400 hover:bg-emerald-50/40 cursor-pointer transition-colors">
//                 <MdUploadFile size={20} />
//                 Choose image files

//                 <input
//                   type="file"
//                   accept="image/jpeg,image/png,image/webp"
//                   multiple={!editingSubmission.ai_identified}
//                   onChange={handleNewImagesChange}
//                   disabled={editLoading}
//                   className="hidden"
//                 />
//               </label>

//               {newImages.length > 0 && (
//                 <div className="space-y-2">
//                   {newImages.map((file, index) => (
//                     <div
//                       key={`${file.name}-${index}`}
//                       className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100"
//                     >
//                       <div className="min-w-0">
//                         <p className="text-xs font-semibold text-gray-700 truncate">
//                           {file.name}
//                         </p>

//                         <p className="text-[11px] text-gray-400">
//                           {(file.size / (1024 * 1024)).toFixed(2)} MB
//                         </p>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => handleRemoveNewImage(index)}
//                         disabled={editLoading}
//                         className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
//                         title="Remove selected file"
//                       >
//                         <MdClose size={18} />
//                       </button>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </section>

//             {/* Edit Footer */}
//             <div className="pt-4 border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-end gap-3">
//               <button
//                 type="button"
//                 onClick={handleCloseEdit}
//                 disabled={editLoading}
//                 className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl disabled:opacity-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={editLoading}
//                 className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl disabled:opacity-50"
//               >
//                 <MdSave size={16} />
//                 {editLoading ? "Saving..." : "Save Draft"}
//               </button>

//               <button
//                 type="button"
//                 onClick={() => handleSaveDraft("pending")}
//                 disabled={editLoading}
//                 className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl disabled:opacity-50"
//               >
//                 {editLoading ? "Processing..." : "Submit for Review"}
//               </button>
//             </div>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import {
  MdSearch,
  MdVisibility,
  MdClose,
  MdEdit,
  MdDelete,
  MdSave,
  MdUploadFile,
  MdFeedback,
  MdImage
} from "react-icons/md";

import {
  getMySubmissionsApi,
  updateDraftApi,
  deleteDraftApi
} from "../../../../../api/authApi";

import { BACKEND_URL } from "../../../../../api/api";

const PLACEHOLDER_IMAGE = "/placeholder-plant.jpg";

const EMPTY_FORM = {
  name: "",
  species: "",
  family: "",
  altitude: "",
  collection_no: "",
  location_code: "",
  locality: "",
  habitat: "",
  habit: "",
  flower_color: "",
  collector_name: "",
  collection_group_members: "",
  collection_date: "",
  latitude: "",
  longitude: ""
};

// -----------------------------------------------------
// HELPERS
// -----------------------------------------------------

const getStatus = (submission) =>
  String(submission?.status || "pending").toLowerCase();

const isAiSubmission = (value) =>
  value === true || value === 1 || value === "1";

const getSubmissionImages = (submission) => {
  if (Array.isArray(submission?.images) && submission.images.length) {
    return submission.images;
  }

  if (submission?.image_url) {
    return [submission.image_url];
  }

  if (submission?.image) {
    return [submission.image];
  }

  return [];
};

const getImageUrl = (image) => {
  if (!image) return PLACEHOLDER_IMAGE;

  const imagePath =
    typeof image === "string"
      ? image
      : image.image_url || image.public_url || image.url || "";

  if (!imagePath) return PLACEHOLDER_IMAGE;

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  if (imagePath.startsWith("/")) {
    return `${BACKEND_URL}${imagePath}`;
  }

  return `${BACKEND_URL}/${imagePath}`;
};

const getImageId = (image) => {
  if (!image || typeof image !== "object") return null;
  return image.id ?? null;
};

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return String(date).split("T")[0];
  }

  return parsed.toLocaleDateString();
};

const getDateInputValue = (date) => {
  if (!date) return "";

  if (/^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
    return String(date);
  }

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getInitialFormValues = (submission) => ({
  name: submission?.name || "",
  species: submission?.species || "",
  family: submission?.family || "",
  altitude: submission?.altitude || "",
  collection_no: submission?.collection_no || "",
  location_code: submission?.location_code || "",
  locality: submission?.locality || "",
  habitat: submission?.habitat || "",
  habit: submission?.habit || "",
  flower_color: submission?.flower_color || "",
  collector_name: submission?.collector_name || "",
  collection_group_members:
    submission?.collection_group_members ||
    submission?.collector_group_members ||
    "",
  collection_date: getDateInputValue(submission?.collection_date),
  latitude: submission?.latitude ?? "",
  longitude: submission?.longitude ?? ""
});

// -----------------------------------------------------
// REUSABLE COMPONENTS
// -----------------------------------------------------

const StatusBadge = ({ status }) => {
  const normalizedStatus = String(status || "pending").toLowerCase();

  const styles = {
    approved: "bg-emerald-100 text-emerald-700",
    rejected: "bg-rose-100 text-rose-700",
    pending: "bg-blue-100 text-blue-700",
    draft: "bg-amber-100 text-amber-700"
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
        styles[normalizedStatus] || "bg-slate-100 text-slate-600"
      }`}
    >
      {normalizedStatus}
    </span>
  );
};

const FormField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false
}) => (
  <label className="block">
    <span className="block text-xs font-semibold text-gray-600 mb-1.5">
      {label}
      {required && <span className="text-rose-500 ml-1">*</span>}
    </span>

    <input
      type={type}
      name={name}
      value={value ?? ""}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
    />
  </label>
);

const DetailField = ({ label, value, className = "" }) => (
  <div
    className={`bg-gray-50 p-3 rounded-2xl border border-gray-100 ${className}`}
  >
    <span className="text-[10px] font-bold text-gray-400 uppercase block mb-1">
      {label}
    </span>

    <span className="text-xs font-semibold text-gray-800 break-words">
      {value || "N/A"}
    </span>
  </div>
);

// -----------------------------------------------------
// MAIN COMPONENT
// -----------------------------------------------------

export default function MySubmissions() {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Details modal
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Edit modal
  const [editingSubmission, setEditingSubmission] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [retainedImages, setRetainedImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [editLoading, setEditLoading] = useState(false);

  // Dropdown menu
  const [openActionMenu, setOpenActionMenu] = useState(null);

  // Delete confirmation modal
  const [deleteConfirmation, setDeleteConfirmation] = useState(null);

  // Action feedback
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // -----------------------------------------------------
  // FETCH SUBMISSIONS
  // -----------------------------------------------------

  const fetchMySubmissions = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const res = await getMySubmissionsApi();

      if (res?.success || Array.isArray(res?.submissions)) {
        setSubmissions(res.submissions || []);
      } else {
        setSubmissions([]);
      }
    } catch (error) {
      console.error("Error fetching submissions:", error);

      setErrorMessage(
        error.response?.data?.message ||
          "Unable to load your submissions."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMySubmissions();
  }, []);

  // -----------------------------------------------------
  // FILTERING
  // -----------------------------------------------------

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((item) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        String(item.species || item.name || "")
          .toLowerCase()
          .includes(search) ||
        String(item.family || "")
          .toLowerCase()
          .includes(search) ||
        `sub-${item.id}`.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        getStatus(item) === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [submissions, searchTerm, statusFilter]);

  const countByStatus = (status) => {
    if (status === "All") return submissions.length;

    return submissions.filter(
      (item) => getStatus(item) === status.toLowerCase()
    ).length;
  };

  // -----------------------------------------------------
  // DETAILS MODAL
  // -----------------------------------------------------

  const handleOpenDetails = (submission) => {
    setOpenActionMenu(null);
    setSelectedSubmission(submission);
    setActiveImageIndex(0);
  };

  const handleCloseDetails = () => {
    setSelectedSubmission(null);
    setActiveImageIndex(0);
  };

  const detailsGallery = getSubmissionImages(selectedSubmission);

  // -----------------------------------------------------
  // EDIT DRAFT
  // -----------------------------------------------------

  const handleOpenEdit = (submission) => {
    if (getStatus(submission) !== "draft") {
      setErrorMessage("Only draft submissions can be edited.");
      return;
    }

    const images = getSubmissionImages(submission);

    setOpenActionMenu(null);
    setEditingSubmission(submission);
    setEditForm(getInitialFormValues(submission));
    setRetainedImages(images);
    setNewImages([]);
    setErrorMessage("");
    setSuccessMessage("");

    // Close details modal if it was open.
    setSelectedSubmission(null);
  };

  const handleCloseEdit = () => {
    if (editLoading) return;

    setEditingSubmission(null);
    setEditForm(EMPTY_FORM);
    setRetainedImages([]);
    setNewImages([]);
  };

  const handleEditFieldChange = (event) => {
    const { name, value } = event.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // -----------------------------------------------------
  // IMAGE MANAGEMENT
  // -----------------------------------------------------

  const handleNewImagesChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (!selectedFiles.length) return;

    const aiSubmission = isAiSubmission(
      editingSubmission?.ai_identified
    );

    const maximumFiles = aiSubmission ? 1 : 5;

    const availableSlots = Math.max(
      0,
      maximumFiles - retainedImages.length - newImages.length
    );

    if (selectedFiles.length > availableSlots) {
      setErrorMessage(
        `You can add a maximum of ${maximumFiles} image(s) for this submission.`
      );

      event.target.value = "";
      return;
    }

    const invalidFile = selectedFiles.find(
      (file) =>
        !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    );

    if (invalidFile) {
      setErrorMessage("Only JPG, PNG, and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    const oversizedFile = selectedFiles.find(
      (file) => file.size > 5 * 1024 * 1024
    );

    if (oversizedFile) {
      setErrorMessage("Each image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setErrorMessage("");
    setNewImages((previous) => [...previous, ...selectedFiles]);

    // Allows selecting the same file again after removing it.
    event.target.value = "";
  };

  const handleRemoveExistingImage = (imageToRemove) => {
    setRetainedImages((previous) =>
      previous.filter((image) => image !== imageToRemove)
    );
  };

  const handleRemoveNewImage = (indexToRemove) => {
    setNewImages((previous) =>
      previous.filter((_, index) => index !== indexToRemove)
    );
  };

  // -----------------------------------------------------
  // SAVE / UPDATE DRAFT
  // -----------------------------------------------------

  const handleSaveDraft = async (targetStatus = "draft") => {
    if (!editingSubmission) return;

    if (!editForm.name.trim() && !editForm.species.trim()) {
      setErrorMessage("Please provide a plant name or species.");
      return;
    }

    const aiSubmission = isAiSubmission(
      editingSubmission.ai_identified
    );

    const totalImages = retainedImages.length + newImages.length;

    if (aiSubmission && totalImages > 1) {
      setErrorMessage("AI submissions can contain only one image.");
      return;
    }

    if (!aiSubmission && totalImages > 5) {
      setErrorMessage(
        "Manual submissions can contain a maximum of five images."
      );
      return;
    }

    try {
      setEditLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      const formData = new FormData();

      Object.entries(editForm).forEach(([key, value]) => {
        formData.append(key, value ?? "");
      });

      // Tell the backend which existing image records to retain.
      const existingImageIds = retainedImages
        .map(getImageId)
        .filter((id) => id !== null);

      formData.append(
        "existingImageIds",
        JSON.stringify(existingImageIds)
      );

      // Keep as draft or submit for review.
      formData.append("targetStatus", targetStatus);

      // Preserve AI/manual submission type.
      formData.append(
        "ai_identified",
        aiSubmission ? "true" : "false"
      );

      // Match the Multer route field names.
      // AI submission: image
      // Manual submission: images
      if (aiSubmission) {
        if (newImages[0]) {
          formData.append("image", newImages[0]);
        }
      } else {
        newImages.forEach((file) => {
          formData.append("images", file);
        });
      }

      const response = await updateDraftApi(
        editingSubmission.id,
        formData
      );

      if (response?.success === false) {
        throw new Error(
          response.message || "Could not update the draft."
        );
      }

      setSuccessMessage(
        targetStatus === "pending"
          ? "Draft submitted for review successfully."
          : "Draft updated successfully."
      );

      setEditingSubmission(null);
      setEditForm(EMPTY_FORM);
      setRetainedImages([]);
      setNewImages([]);

      await fetchMySubmissions();
    } catch (error) {
      console.error("Error updating draft:", error);

      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to update the draft."
      );
    } finally {
      setEditLoading(false);
    }
  };

  // -----------------------------------------------------
  // DELETE DRAFT - OPEN CONFIRMATION
  // -----------------------------------------------------

  const handleOpenDeleteConfirmation = (submission) => {
    if (getStatus(submission) !== "draft") {
      setErrorMessage("Only draft submissions can be deleted.");
      return;
    }

    setOpenActionMenu(null);
    setErrorMessage("");
    setSuccessMessage("");
    setDeleteConfirmation(submission);
  };

  // -----------------------------------------------------
  // DELETE DRAFT - CONFIRM
  // -----------------------------------------------------

  const handleDeleteDraft = async () => {
    if (!deleteConfirmation) return;

    const submission = deleteConfirmation;

    try {
      setActionLoadingId(submission.id);
      setErrorMessage("");
      setSuccessMessage("");

      const response = await deleteDraftApi(submission.id);

      if (response?.success === false) {
        throw new Error(
          response.message || "Could not delete the draft."
        );
      }

      setSuccessMessage("Draft deleted successfully.");
      setDeleteConfirmation(null);

      if (selectedSubmission?.id === submission.id) {
        setSelectedSubmission(null);
      }

      await fetchMySubmissions();
    } catch (error) {
      console.error("Error deleting draft:", error);

      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Failed to delete the draft."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  // -----------------------------------------------------
  // RENDER
  // -----------------------------------------------------

  return (
    <div className="space-y-6">
      {/* HEADER */}
      {/* <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Submissions
        </h1>

        <p className="text-sm text-gray-500">
          Track your herbarium submissions, edit drafts, and review admin
          feedback.
        </p>
      </div> */}

      {/* FEEDBACK MESSAGES */}
      {errorMessage && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{errorMessage}</span>

          <button
            type="button"
            onClick={() => setErrorMessage("")}
            className="shrink-0"
            aria-label="Dismiss error"
          >
            <MdClose size={18} />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            className="shrink-0"
            aria-label="Dismiss success message"
          >
            <MdClose size={18} />
          </button>
        </div>
      )}

      {/* FILTER BAR */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative w-full md:w-80">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

          <input
            type="text"
            placeholder="Search submissions..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["All", "Approved", "Pending", "Rejected", "Draft"].map(
            (status) => {
              const count = countByStatus(status);
              const isActive = statusFilter === status;

              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {status} ({count})
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* SUBMISSIONS TABLE */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100 text-[11px] font-bold text-gray-400 tracking-wider uppercase">
                <th className="py-4 px-6">Submission ID</th>
                <th className="py-4 px-6">Plant Name</th>
                <th className="py-4 px-6">Family</th>
                <th className="py-4 px-6">Date Submitted</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6">Feedback</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 text-sm">
              {loading ? (
                <tr>
                  <td
                    colSpan="7"
                    className="py-8 text-center text-gray-400"
                  >
                    Loading submissions...
                  </td>
                </tr>
              ) : filteredSubmissions.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="py-8 text-center text-gray-400"
                  >
                    No submissions found.
                  </td>
                </tr>
              ) : (
                filteredSubmissions.map((item) => {
                  const isDraft = getStatus(item) === "draft";
                  const isDeleting = actionLoadingId === item.id;
                  const isMenuOpen = openActionMenu === item.id;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50/60 transition-colors"
                    >
                      <td className="py-4 px-6 font-mono text-xs font-semibold text-gray-600">
                        SUB-{String(item.id).padStart(4, "0")}
                      </td>

                      <td className="py-4 px-6">
                        <p className="font-semibold italic text-gray-800">
                          {item.species || item.name || "Unidentified"}
                        </p>

                        {item.author && (
                          <p className="text-xs text-gray-400 font-normal">
                            {item.author}
                          </p>
                        )}
                      </td>

                      <td className="py-4 px-6 text-gray-600 font-medium">
                        {item.family || "—"}
                      </td>

                      <td className="py-4 px-6 text-gray-500 text-xs">
                        {formatDate(item.created_at)}
                      </td>

                      <td className="py-4 px-6">
                        <StatusBadge status={item.status} />
                      </td>

                      <td className="py-4 px-6 text-xs text-gray-500 max-w-xs">
                        <p className="truncate">
                          {item.rejection_reason ||
                            item.reviewer_comments ||
                            item.feedback ||
                            "—"}
                        </p>
                      </td>

                      {/* ACTIONS DROPDOWN */}
                      <td className="py-4 px-6">
                        <div className="relative flex justify-center">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenActionMenu((previous) =>
                                previous === item.id ? null : item.id
                              )
                            }
                            disabled={isDeleting}
                            aria-expanded={isMenuOpen}
                            aria-haspopup="true"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors disabled:opacity-50"
                          >
                            Actions

                            <span
                              className={`text-[10px] transition-transform ${
                                isMenuOpen ? "rotate-180" : ""
                              }`}
                            >
                              ▼
                            </span>
                          </button>

                          {isMenuOpen && (
                            <>
                              {/* Backdrop closes the dropdown */}
                              <button
                                type="button"
                                aria-label="Close actions menu"
                                onClick={() => setOpenActionMenu(null)}
                                className="fixed inset-0 z-30 cursor-default"
                              />

                              {/* Dropdown menu */}
                              <div className="absolute right-0 top-full mt-2 z-40 w-48 rounded-xl border border-gray-100 bg-white py-1.5 shadow-xl">
                                <button
                                  type="button"
                                  onClick={() => handleOpenDetails(item)}
                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-xs font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                                >
                                  <MdVisibility size={17} />
                                  Show Details
                                </button>

                                {isDraft && (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => handleOpenEdit(item)}
                                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-xs font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                                    >
                                      <MdEdit size={17} />
                                      Edit Draft
                                    </button>

                                    <div className="my-1 border-t border-gray-100" />

                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleOpenDeleteConfirmation(item)
                                      }
                                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                                    >
                                      <MdDelete size={17} />
                                      Delete Draft
                                    </button>
                                  </>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="p-4 border-t border-gray-100 text-xs text-gray-400 flex justify-between items-center">
          <span>
            Showing {filteredSubmissions.length} of {submissions.length}{" "}
            submissions
          </span>

          <button
            type="button"
            onClick={fetchMySubmissions}
            disabled={loading}
            className="text-emerald-700 font-semibold hover:text-emerald-900 disabled:opacity-50"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* ================================================= */}
      {/* DETAILS MODAL */}
      {/* ================================================= */}

      {selectedSubmission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-gray-100 relative p-6 space-y-6">
            {/* MODAL HEADER */}
            <div className="flex items-start justify-between border-b border-gray-100 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-md">
                    SUB-{String(selectedSubmission.id).padStart(4, "0")}
                  </span>

                  <StatusBadge status={selectedSubmission.status} />
                </div>

                <h2 className="text-2xl font-bold italic text-gray-800">
                  {selectedSubmission.name ||
                    selectedSubmission.species ||
                    "N/A"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleCloseDetails}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full"
                aria-label="Close details"
              >
                <MdClose size={22} />
              </button>
            </div>

            {/* IMAGE GALLERY */}
            <div className="space-y-3">
              <div className="w-full bg-amber-50 rounded-2xl overflow-hidden border border-gray-200 flex items-center justify-center min-h-[250px] max-h-[500px]">
                {detailsGallery.length > 0 ? (
                  <img
                    src={getImageUrl(detailsGallery[activeImageIndex])}
                    alt={selectedSubmission.name || "Plant specimen"}
                    className="w-full h-auto max-h-[500px] object-contain"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = PLACEHOLDER_IMAGE;
                    }}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 py-12 text-gray-400">
                    <MdImage size={42} />
                    <span className="text-sm">
                      No specimen image available
                    </span>
                  </div>
                )}
              </div>

              {detailsGallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {detailsGallery.map((image, index) => (
                    <button
                      key={getImageId(image) ?? index}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 ${
                        activeImageIndex === index
                          ? "border-emerald-600 ring-2 ring-emerald-600/20"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={getImageUrl(image)}
                        alt={`Specimen ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* TAXONOMY */}
            <section>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Taxonomy & Identification
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <DetailField
                  label="Plant Name"
                  value={
                    selectedSubmission.name || selectedSubmission.species
                  }
                />

                <DetailField
                  label="Species"
                  value={selectedSubmission.species}
                />

                <DetailField
                  label="Family"
                  value={selectedSubmission.family}
                />

                <DetailField
                  label="Location Code"
                  value={selectedSubmission.location_code}
                />

                <DetailField
                  label="Altitude"
                  value={selectedSubmission.altitude}
                />

                <DetailField
                  label="Collection Number"
                  value={selectedSubmission.collection_no}
                />
              </div>
            </section>

            {/* COLLECTION INFORMATION */}
            <section>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Collection Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <DetailField
                  label="Collector Name"
                  value={selectedSubmission.collector_name}
                />

                <DetailField
                  label="Collection Date"
                  value={formatDate(selectedSubmission.collection_date)}
                />

                <DetailField
                  label="Group Members"
                  value={
                    selectedSubmission.collection_group_members ||
                    selectedSubmission.collector_group_members
                  }
                  className="sm:col-span-3"
                />
              </div>
            </section>

            {/* BOTANICAL CHARACTERISTICS */}
            <section>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Botanical Characteristics
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <DetailField
                  label="Habit"
                  value={selectedSubmission.habit}
                />

                <DetailField
                  label="Flower Color"
                  value={selectedSubmission.flower_color}
                />

                <DetailField
                  label="Habitat"
                  value={selectedSubmission.habitat}
                />
              </div>
            </section>

            {/* LOCATION */}
            <section>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Location & Coordinates
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <DetailField
                  label="Locality"
                  value={
                    selectedSubmission.locality ||
                    selectedSubmission.location_code
                  }
                  className="sm:col-span-3"
                />

                <DetailField
                  label="Latitude"
                  value={selectedSubmission.latitude}
                />

                <DetailField
                  label="Longitude"
                  value={selectedSubmission.longitude}
                />
              </div>
            </section>

            {/* REVIEWER FEEDBACK */}
            {(selectedSubmission.rejection_reason ||
              selectedSubmission.reviewer_comments ||
              selectedSubmission.feedback) && (
              <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 space-y-1">
                <div className="flex items-center gap-1.5 text-amber-800 font-bold text-xs">
                  <MdFeedback size={16} />
                  <span>Admin Feedback / Reviewer Notes</span>
                </div>

                <p className="text-xs text-amber-900 leading-relaxed">
                  {selectedSubmission.rejection_reason ||
                    selectedSubmission.reviewer_comments ||
                    selectedSubmission.feedback}
                </p>
              </div>
            )}

            {/* DETAILS FOOTER - CLOSE ONLY */}
            <div className="pt-3 flex justify-end border-t border-gray-100">
              <button
                type="button"
                onClick={handleCloseDetails}
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* EDIT DRAFT MODAL */}
      {/* ================================================= */}

      {editingSubmission && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleSaveDraft("draft");
            }}
            className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-6"
          >
            {/* EDIT HEADER */}
            <div className="flex items-start justify-between border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md">
                  SUB-{String(editingSubmission.id).padStart(4, "0")}
                </span>

                <h2 className="text-xl font-bold text-gray-800 mt-2">
                  Edit Draft Submission
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  Update the information and save your existing draft.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseEdit}
                disabled={editLoading}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full disabled:opacity-50"
                aria-label="Close edit modal"
              >
                <MdClose size={22} />
              </button>
            </div>

            {/* TAXONOMY FIELDS */}
            <section className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Taxonomy & Identification
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Plant Name"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Species"
                  name="species"
                  value={editForm.species}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Family"
                  name="family"
                  value={editForm.family}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Altitude"
                  name="altitude"
                  value={editForm.altitude}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Collection Number"
                  name="collection_no"
                  value={editForm.collection_no}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Location Code"
                  name="location_code"
                  value={editForm.location_code}
                  onChange={handleEditFieldChange}
                />
              </div>
            </section>

            {/* COLLECTION FIELDS */}
            <section className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Collection Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Collector Name"
                  name="collector_name"
                  value={editForm.collector_name}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Collection Date"
                  name="collection_date"
                  type="date"
                  value={editForm.collection_date}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Group Members"
                  name="collection_group_members"
                  value={editForm.collection_group_members}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Locality"
                  name="locality"
                  value={editForm.locality}
                  onChange={handleEditFieldChange}
                />
              </div>
            </section>

            {/* BOTANICAL FIELDS */}
            <section className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Botanical Characteristics
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Habit"
                  name="habit"
                  value={editForm.habit}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Flower Color"
                  name="flower_color"
                  value={editForm.flower_color}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Habitat"
                  name="habitat"
                  value={editForm.habitat}
                  onChange={handleEditFieldChange}
                />
              </div>
            </section>

            {/* COORDINATES */}
            <section className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Location Coordinates
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Latitude"
                  name="latitude"
                  value={editForm.latitude}
                  onChange={handleEditFieldChange}
                />

                <FormField
                  label="Longitude"
                  name="longitude"
                  value={editForm.longitude}
                  onChange={handleEditFieldChange}
                />
              </div>
            </section>

            {/* EXISTING IMAGES */}
            <section className="space-y-3">
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Existing Specimen Images
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Remove an image only if you want it deleted from this
                  submission.
                </p>
              </div>

              {retainedImages.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {retainedImages.map((image, index) => (
                    <div
                      key={getImageId(image) ?? index}
                      className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-200"
                    >
                      <img
                        src={getImageUrl(image)}
                        alt={`Existing specimen ${index + 1}`}
                        className="w-full h-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => handleRemoveExistingImage(image)}
                        disabled={editLoading}
                        title="Remove existing image"
                        className="absolute top-1 right-1 p-1 rounded-full bg-rose-600 text-white hover:bg-rose-700 disabled:opacity-50"
                      >
                        <MdClose size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400">
                  No existing images retained.
                </p>
              )}
            </section>

            {/* NEW IMAGES */}
            <section className="space-y-3">
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Add New Images
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  {isAiSubmission(editingSubmission.ai_identified)
                    ? "AI submissions support one image."
                    : "Manual submissions support up to five images."}{" "}
                  Maximum file size: 5 MB per image.
                </p>
              </div>

              <label className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-gray-200 rounded-2xl text-sm text-gray-500 hover:border-emerald-400 hover:bg-emerald-50/40 cursor-pointer transition-colors">
                <MdUploadFile size={20} />
                Choose image files

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple={
                    !isAiSubmission(editingSubmission.ai_identified)
                  }
                  onChange={handleNewImagesChange}
                  disabled={editLoading}
                  className="hidden"
                />
              </label>

              {newImages.length > 0 && (
                <div className="space-y-2">
                  {newImages.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-700 truncate">
                          {file.name}
                        </p>

                        <p className="text-[11px] text-gray-400">
                          {(file.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveNewImage(index)}
                        disabled={editLoading}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                        title="Remove selected file"
                      >
                        <MdClose size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* EDIT FOOTER */}
            <div className="pt-4 border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={handleCloseEdit}
                disabled={editLoading}
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={editLoading}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl disabled:opacity-50"
              >
                <MdSave size={16} />
                {editLoading ? "Saving..." : "Save Draft"}
              </button>

              <button
                type="button"
                onClick={() => handleSaveDraft("pending")}
                disabled={editLoading}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl disabled:opacity-50"
              >
                {editLoading ? "Processing..." : "Submit for Review"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ================================================= */}
      {/* DELETE CONFIRMATION MODAL */}
      {/* ================================================= */}

      {deleteConfirmation && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm px-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-draft-title"
            className="w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl"
          >
            {/* DIALOG HEADER */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2
                id="delete-draft-title"
                className="text-lg font-semibold text-[#092b1b]"
              >
                Delete Draft Submission
              </h2>

              <button
                type="button"
                disabled={actionLoadingId !== null}
                onClick={() => setDeleteConfirmation(null)}
                className="text-gray-400 hover:text-gray-700 disabled:opacity-40"
                aria-label="Close confirmation dialog"
              >
                <MdClose size={22} />
              </button>
            </div>

            {/* WARNING */}
            <div className="mt-5">
              <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4">
                <MdDelete
                  size={24}
                  className="shrink-0 text-rose-600"
                />

                <div>
                  <p className="text-sm font-semibold text-rose-800">
                    Are you sure you want to delete this draft?
                  </p>

                  <p className="mt-1 text-sm text-rose-700">
                    This action cannot be undone. The submission and its
                    associated specimen images will be deleted.
                  </p>
                </div>
              </div>

              {/* SUBMISSION DETAILS */}
              <div className="mt-4 rounded-xl bg-gray-50 p-4">
                <p className="text-xs font-semibold uppercase text-gray-500">
                  Submission
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  SUB-
                  {String(deleteConfirmation.id).padStart(4, "0")}
                </p>

                <p className="mt-1 text-sm italic text-gray-600">
                  {deleteConfirmation.species ||
                    deleteConfirmation.name ||
                    "Unidentified plant"}
                </p>

                <div className="mt-2">
                  <StatusBadge status={deleteConfirmation.status} />
                </div>
              </div>
            </div>

            {/* DIALOG FOOTER */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmation(null)}
                disabled={actionLoadingId !== null}
                className="rounded-xl bg-gray-100 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteDraft}
                disabled={actionLoadingId !== null}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {actionLoadingId !== null ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <MdDelete size={17} />
                    Confirm Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
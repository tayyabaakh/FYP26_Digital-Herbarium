// // const db = require('../config/db');
// // const cloudinary = require('../config/cloudinary');
// // const { sendSubmissionRejectionEmail } = require("../services/rejectionEmail");

// // // Helper to extract genus and species
// // const parseTaxonomyName = (inputName) => {
// //   if (!inputName) return { genus: null, species: null };

// //   const clean = inputName.trim();
// //   const parts = clean.split(/\s+/);

// //   if (parts.length === 1) {
// //     return { genus: clean, species: null };
// //   }

// //   const species = parts[parts.length - 1];
// //   const genus = parts.slice(0, parts.length - 1).join(" ");

// //   return { genus, species };
// // };

// // // Helper to parse DMS strings or raw coordinates into valid numeric Decimals for MySQL
// // const parseCoordinateToDecimal = (coordStr) => {
// //   if (coordStr === null || coordStr === undefined || coordStr === '') return null;
  
// //   // If already a valid number, return float
// //   if (!isNaN(coordStr)) return parseFloat(coordStr);

// //   const str = String(coordStr).trim();

// //   // Try regex matching for DMS format: e.g., 34°58'49.3
// //   const dmsRegex = /(\d+)\s*°\s*(\d+)\s*[\'′]\s*([\d\.]+)/;
// //   const match = str.match(dmsRegex);

// //   if (match) {
// //     const degrees = parseFloat(match[1]);
// //     const minutes = parseFloat(match[2]);
// //     const seconds = parseFloat(match[3]);
// //     let decimal = degrees + (minutes / 60) + (seconds / 3600);
// //     return parseFloat(decimal.toFixed(6));
// //   }

// //   // Fallback: strip out degree/minute symbols and extract basic floating number
// //   const sanitized = str.replace(/[^0-9.-]/g, '');
// //   const parsed = parseFloat(sanitized);
// //   return isNaN(parsed) ? null : parsed;
// // };

// // // =====================================================
// // // CREATE SUBMISSION
// // // =====================================================
// // const createSubmission = async (req, res) => {
// //     try {
// //         if (!req.user) {
// //             return res.status(401).json({
// //                 success: false,
// //                 message: "Authentication required."
// //             });
// //         }

// //         if (req.user.role !== "botanist") {
// //             return res.status(403).json({
// //                 success: false,
// //                 message: "Only botanists can create submissions."
// //             });
// //         }

// //         const botanist_id = req.user.userId;

// //         const {
// //             name,
// //             family,
// //             location_code,
// //             collection_no,
// //             habitat,
// //             habit,
// //             flower_color,
// //             collector_name,
// //             collection_group_members,
// //             collection_date,
// //             locality,
// //             latitude,
// //             longitude,
// //             submission_reason
// //         } = req.body;

// //         // Validation
// //         if (!name) {
// //             return res.status(400).json({
// //                 success: false,
// //                 message: 'Plant scientific name is required'
// //             });
// //         }

// //         if (!family) {
// //             return res.status(400).json({
// //                 success: false,
// //                 message: 'Family is required'
// //             });
// //         }

// //         // Parse Genus and Species
// //         const { genus, species } = parseTaxonomyName(name);

// //         // Upload image to Cloudinary
// //         // let imageUrl = null;
// //         // if (req.file) {
// //         //     const result = await new Promise((resolve, reject) => {
// //         //         const uploadStream = cloudinary.uploader.upload_stream(
// //         //             {
// //         //                 folder: "flora-digitalis/specimens",
// //         //                 resource_type: "image"
// //         //             },
// //         //             (error, result) => {
// //         //                 if (error) reject(error);
// //         //                 else resolve(result);
// //         //             }
// //         //         );
// //         //         uploadStream.end(req.file.buffer);
// //         //     });
// //         //     imageUrl = result.secure_url;
// //         // }
// // // Get uploaded files from either AI or Manual submission
// // const uploadedImages = [
// //     ...(req.files?.image || []),
// //     ...(req.files?.images || [])
// // ];

// // // Upload images to Cloudinary
// // const imageUrls = [];

// // for (const file of uploadedImages) {
// //     const result = await new Promise((resolve, reject) => {
// //         const uploadStream = cloudinary.uploader.upload_stream(
// //             {
// //                 folder: "flora-digitalis/specimens",
// //                 resource_type: "image"
// //             },
// //             (error, result) => {
// //                 if (error) reject(error);
// //                 else resolve(result);
// //             }
// //         );

// //         uploadStream.end(file.buffer);
// //     });

// //     imageUrls.push(result.secure_url);
// // }

// // // Keep the first image in the existing database column
// // const imageUrl = imageUrls[0] || null;



// //         // Sanitize coordinates to numeric decimal format
// //         const cleanLat = parseCoordinateToDecimal(latitude);
// //         const cleanLng = parseCoordinateToDecimal(longitude);

// //         const query = `
// //             INSERT INTO botanist_submissions
// //             (
// //                 botanist_id,
// //                 name,
// //                 family,
// //                 species,
// //                 location_code,
// //                 collection_no,
// //                 habitat,
// //                 habit,
// //                 flower_color,
// //                 collector_name,
// //                 collection_group_members,
// //                 collection_date,
// //                 locality,
// //                 latitude,
// //                 longitude,
// //                 ai_identified,
// //                 ai_confidence,
// //                 image_url,
// //                 status,
// //                 submission_reason
// //             )
// //             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)
// //         `;

// //         const values = [
// //             botanist_id,
// //             genus,
// //             family.trim(),
// //             species,
// //             location_code || null,
// //             collection_no || null,
// //             habitat || null,
// //             habit || null,
// //             flower_color || null,
// //             collector_name || null,
// //             collection_group_members || null,
// //             collection_date || null,
// //             locality || null,
// //             cleanLat,
// //             cleanLng,
// //             false,
// //             null,
// //             imageUrl,
// //             'pending',
// //             typeof submission_reason === "string"
// //         ? submission_reason.trim() || null
// //         : null
// //         ];

// //         const [result] = await db.query(query, values);

// //         return res.status(201).json({
// //             success: true,
// //             message: 'Botanist submission created successfully',
// //             submissionId: result.insertId,
// //             imageUrl: imageUrl
// //         });

// //     } catch (error) {
// //         console.error('Create Submission Error:', error);
// //         return res.status(500).json({
// //             success: false,
// //             message: 'Failed to create submission',
// //             error: error.message
// //         });
// //     }
// // };

// // // =====================================================
// // // SAVE DRAFT
// // // =====================================================
// // const saveDraft = async (req, res) => {
// //     try {
// //         if (!req.user) {
// //             return res.status(401).json({
// //                 success: false,
// //                 message: "Authentication required."
// //             });
// //         }

// //         if (req.user.role !== "botanist") {
// //             return res.status(403).json({
// //                 success: false,
// //                 message: "Only botanists can save drafts."
// //             });
// //         }

// //         const botanist_id = req.user.userId;

// //         const {
// //             name,
// //             family,
// //             location_code,
// //             collection_no,
// //             habitat,
// //             habit,
// //             flower_color,
// //             collector_name,
// //             collection_group_members,
// //             collection_date,
// //             locality,
// //             latitude,
// //             longitude
// //         } = req.body;

// //         // FIXED: Replaced non-existent parseSpeciesFromName with parseTaxonomyName
// //         const { genus, species } = parseTaxonomyName(name);

// //         // let imageUrl = null;
// //         // if (req.file) {
// //         //     const result = await new Promise((resolve, reject) => {
// //         //         const uploadStream = cloudinary.uploader.upload_stream(
// //         //             {
// //         //                 folder: "flora-digitalis/specimens/drafts",
// //         //                 resource_type: "image"
// //         //             },
// //         //             (error, result) => {
// //         //                 if (error) reject(error);
// //         //                 else resolve(result);
// //         //             }
// //         //         );
// //         //         uploadStream.end(req.file.buffer);
// //         //     });
// //         //     imageUrl = result.secure_url;
// //         // }

// // // Get uploaded files from either AI or Manual submission
// // const uploadedImages = [
// //     ...(req.files?.image || []),
// //     ...(req.files?.images || [])
// // ];

// // // Upload images to Cloudinary
// // const imageUrls = [];

// // for (const file of uploadedImages) {
// //     const result = await new Promise((resolve, reject) => {
// //         const uploadStream = cloudinary.uploader.upload_stream(
// //             {
// //                 folder: "flora-digitalis/specimens/drafts",
// //                 resource_type: "image"
// //             },
// //             (error, result) => {
// //                 if (error) reject(error);
// //                 else resolve(result);
// //             }
// //         );

// //         uploadStream.end(file.buffer);
// //     });

// //     imageUrls.push(result.secure_url);
// // }

// // const imageUrl = imageUrls[0] || null;        




// //         const cleanLat = parseCoordinateToDecimal(latitude);
// //         const cleanLng = parseCoordinateToDecimal(longitude);

// //         const query = `
// //             INSERT INTO botanist_submissions
// //             (
// //                 botanist_id,
// //                 name,
// //                 family,
// //                 species,
// //                 location_code,
// //                 collection_no,
// //                 habitat,
// //                 habit,
// //                 flower_color,
// //                 collector_name,
// //                 collection_group_members,
// //                 collection_date,
// //                 locality,
// //                 latitude,
// //                 longitude,
// //                 ai_identified,
// //                 ai_confidence,
// //                 image_url,
// //                 status
// //             )
// //             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// //         `;

// //         const values = [
// //             botanist_id,
// //             genus || name || null,
// //             family || null,
// //             species || null,
// //             location_code || null,
// //             collection_no || null,
// //             habitat || null,
// //             habit || null,
// //             flower_color || null,
// //             collector_name || null,
// //             collection_group_members || null,
// //             collection_date || null,
// //             locality || null,
// //             cleanLat,
// //             cleanLng,
// //             false,
// //             null,
// //             imageUrl,
// //             'draft'
// //         ];

// //         const [result] = await db.query(query, values);

// //         return res.status(201).json({
// //             success: true,
// //             message: 'Draft saved successfully',
// //             draftId: result.insertId,
// //             imageUrl: imageUrl
// //         });

// //     } catch (error) {
// //         console.error('Save Draft Error:', error);
// //         return res.status(500).json({
// //             success: false,
// //             message: 'Failed to save draft',
// //             error: error.message
// //         });
// //     }
// // };

// // const getMySubmissions = async (req, res) => {
// //     try {
// //         if (!req.user) {
// //             return res.status(401).json({
// //                 success: false,
// //                 message: "Authentication required."
// //             });
// //         }

// //         if (req.user.role !== "botanist") {
// //             return res.status(403).json({
// //                 success: false,
// //                 message: "Only botanists can view their submissions."
// //             });
// //         }

// //         const botanist_id = req.user.userId;

// //         const query = `
// //             SELECT
// //                 id,
// //                 name,
// //                 family,
// //                 species,
// //                 collection_date,
// //                 locality,
// //                 status,
// //                 image_url,
// //                 created_at
// //             FROM botanist_submissions
// //             WHERE botanist_id = ?
// //             ORDER BY created_at DESC
// //         `;

// //         const [rows] = await db.query(query, [botanist_id]);

// //         return res.status(200).json({
// //             success: true,
// //             submissions: rows
// //         });

// //     } catch (error) {
// //         console.error("Get My Submissions Error:", error);
// //         return res.status(500).json({
// //             success: false,
// //             message: "Failed to fetch submissions",
// //             error: error.message
// //         });
// //     }
// // };

// // const getAllSubmissionsForAdmin = async (req, res) => {
// //     try {
// //         if (!req.user) {
// //             return res.status(401).json({
// //                 success: false,
// //                 message: "Authentication required."
// //             });
// //         }

// //         if (req.user.role !== "admin") {
// //             return res.status(403).json({
// //                 success: false,
// //                 message: "Access denied. Admin privileges required."
// //             });
// //         }

// //         const { status = 'pending' } = req.query;

// //         const query = `
// //             SELECT 
// //                 bs.*,
// //                 u.name AS botanist_name,
// //                 u.email AS botanist_email
// //             FROM botanist_submissions bs
// //             LEFT JOIN users u ON bs.botanist_id = u.id
// //             WHERE bs.status = ?
// //             ORDER BY bs.created_at ASC
// //         `;

// //         const [submissions] = await db.query(query, [status]);

// //         return res.status(200).json({
// //             success: true,
// //             count: submissions.length,
// //             submissions
// //         });

// //     } catch (error) {
// //         console.error("Get All Submissions Error:", error);
// //         return res.status(500).json({
// //             success: false,
// //             message: "Failed to fetch submissions for admin review.",
// //             error: error.message
// //         });
// //     }
// // };

// // const approveSubmission = async (req, res) => {
// //     const connection = await db.getConnection();

// //     try {
// //         if (!req.user) {
// //             return res.status(401).json({
// //                 success: false,
// //                 message: "Authentication required."
// //             });
// //         }

// //         if (req.user.role !== "admin") {
// //             return res.status(403).json({
// //                 success: false,
// //                 message: "Access denied. Admin privileges required."
// //             });
// //         }

// //         const { id } = req.params;

// //         await connection.beginTransaction();

// //         const [submissions] = await connection.query(
// //             `SELECT * FROM botanist_submissions WHERE id = ? FOR UPDATE`,
// //             [id]
// //         );

// //         if (submissions.length === 0) {
// //             await connection.rollback();
// //             return res.status(404).json({
// //                 success: false,
// //                 message: "Submission not found."
// //             });
// //         }

// //         const submission = submissions[0];

// //         if (submission.status === "approved") {
// //             await connection.rollback();
// //             return res.status(400).json({
// //                 success: false,
// //                 message: "Submission has already been approved."
// //             });
// //         }

// //         const insertHerbariumQuery = `
// //             INSERT INTO herbarium_data (
// //                 specimen_id_gh_number,
// //                 name,
// //                 family,
// //                 species,
// //                 location_code,
// //                 collection_no,
// //                 habitat,
// //                 habit,
// //                 flower_color,
// //                 collector_name,
// //                 collector_group_members,
// //                 date,
// //                 locality,
// //                 latitude,
// //                 longitude,
// //                 image_url
// //             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// //         `;

// //         const herbariumValues = [
// //             submission.id ? String(submission.id) : null,
// //             submission.name || null,
// //             submission.family || null,
// //             submission.species || null,
// //             submission.location_code || null,
// //             submission.collection_no || null,
// //             submission.habitat || null,
// //             submission.habit || null,
// //             submission.flower_color || null,
// //             submission.collector_name || null,
// //             submission.collection_group_members || submission.collector_group_members || null,
// //             submission.collection_date || submission.date || null,
// //             submission.locality || null,
// //             submission.latitude || null,
// //             submission.longitude || null,
// //             submission.image_url || submission.image || null
// //         ];

// //         const [insertResult] = await connection.query(insertHerbariumQuery, herbariumValues);

// //         await connection.query(
// //             `UPDATE botanist_submissions 
// //              SET status = 'approved', 
// //                  reviewed_by = ?, 
// //                  reviewed_at = NOW() 
// //              WHERE id = ?`,
// //             [req.user.userId || req.user.id, id]
// //         );

// //         await connection.commit();

// //         return res.status(200).json({
// //             success: true,
// //             message: "Submission approved and successfully transferred to herbarium data.",
// //             herbariumId: insertResult.insertId
// //         });

// //     } catch (error) {
// //         if (connection) await connection.rollback();
// //         console.error("Approve Submission Error:", error);
// //         return res.status(500).json({
// //             success: false,
// //             message: error.sqlMessage || error.message || "Failed to approve submission."
// //         });
// //     } 
// //     finally {
// //         if (connection) connection.release();
// //     }
// // };

// // // =====================================================
// // // REJECT SUBMISSION
// // // =====================================================
// // const rejectSubmission = async (req, res) => {
// //     try {
// //         if (!req.user || req.user.role !== "admin") {
// //             return res.status(403).json({
// //                 success: false,
// //                 message: "Access denied. Admin privileges required."
// //             });
// //         }

// //         const { id } = req.params;
// //         const { rejection_reason, reviewer_comments } = req.body;
// //         const adminId = req.user.id || req.user.userId;

// //         // Combine reason and comments if both are provided
// //         const finalReason = rejection_reason || reviewer_comments || null;

// //         const [submissions] = await db.query(
// //             `SELECT bs.*, u.email as botanist_email, u.name as botanist_user_name 
// //              FROM botanist_submissions bs 
// //              LEFT JOIN users u ON bs.botanist_id = u.id 
// //              WHERE bs.id = ?`,
// //             [id]
// //         );

// //         if (submissions.length === 0) {
// //             return res.status(404).json({
// //                 success: false,
// //                 message: "Submission not found."
// //             });
// //         }

// //         const submission = submissions[0];

// //         // REMOVED reviewer_comments from the UPDATE query
// //         await db.query(
// //             `UPDATE botanist_submissions 
// //              SET status = 'rejected',
// //                  rejection_reason = ?,
// //                  reviewed_by = ?,
// //                  reviewed_at = NOW()
// //              WHERE id = ?`,
// //             [
// //                 finalReason,
// //                 adminId,
// //                 id
// //             ]
// //         );

// //         const targetEmail = submission.botanist_email;
// //         const botanistName =  submission.botanist_user_name || "Botanist";
// //         const plantName = submission.name || submission.family || "Specimen";

// //         if (targetEmail) {
// //             try {
// //                 await sendSubmissionRejectionEmail(
// //                     targetEmail,
// //                     botanistName,
// //                     id,
// //                     plantName,
// //                     finalReason
// //                 );
// //             } catch (emailErr) {
// //                 console.error("Failed to send rejection email notification:", emailErr);
// //             }
// //         }

// //         return res.status(200).json({
// //             success: true,
// //             message: "Submission rejected and notification sent."
// //         });

// //     } catch (error) {
// //         console.error("Reject Submission Error:", error);
// //         return res.status(500).json({
// //             success: false,
// //             message: "Failed to reject submission.",
// //             error: error.message
// //         });
// //     }
// // };

// // module.exports = {
// //     createSubmission,
// //     saveDraft,
// //     getMySubmissions,
// //     getAllSubmissionsForAdmin,
// //     approveSubmission,
// //     rejectSubmission
// // };


// const db = require("../config/db");
// const {
//     uploadToR2,
//     deleteManyFromR2
// } = require("../config/r2");
// const {
//     sendSubmissionRejectionEmail
// } = require("../services/rejectionEmail");

// // =====================================================
// // HELPERS
// // =====================================================

// const parseTaxonomyName = (inputName) => {
//     if (!inputName) {
//         return { genus: null, species: null };
//     }

//     const clean = String(inputName).trim();
//     const parts = clean.split(/\s+/);

//     if (parts.length === 1) {
//         return { genus: clean, species: null };
//     }

//     return {
//         genus: parts.slice(0, -1).join(" "),
//         species: parts[parts.length - 1]
//     };
// };

// const parseCoordinateToDecimal = (coordStr) => {
//     if (
//         coordStr === null ||
//         coordStr === undefined ||
//         coordStr === ""
//     ) {
//         return null;
//     }

//     if (!isNaN(coordStr)) {
//         return parseFloat(coordStr);
//     }

//     const str = String(coordStr).trim();

//     const dmsRegex =
//         /(\d+)\s*°\s*(\d+)\s*[\'′]\s*([\d.]+)/;

//     const match = str.match(dmsRegex);

//     if (match) {
//         const degrees = parseFloat(match[1]);
//         const minutes = parseFloat(match[2]);
//         const seconds = parseFloat(match[3]);

//         let decimal =
//             degrees + minutes / 60 + seconds / 3600;

//         if (/[SW]/i.test(str)) {
//             decimal *= -1;
//         }

//         return parseFloat(decimal.toFixed(7));
//     }

//     const sanitized = str.replace(/[^0-9.-]/g, "");
//     const parsed = parseFloat(sanitized);

//     return Number.isNaN(parsed) ? null : parsed;
// };

// const getUploadedFiles = (req) => {
//     const singleImages = req.files?.image || [];
//     const multipleImages = req.files?.images || [];

//     if (singleImages.length && multipleImages.length) {
//         const error = new Error(
//             "Use either the image field for AI submissions or the images field for manual submissions."
//         );
//         error.statusCode = 400;
//         throw error;
//     }

//     if (singleImages.length > 1) {
//         const error = new Error(
//             "AI submissions can contain only one image."
//         );
//         error.statusCode = 400;
//         throw error;
//     }

//     if (multipleImages.length > 5) {
//         const error = new Error(
//             "Manual submissions can contain a maximum of five images."
//         );
//         error.statusCode = 400;
//         throw error;
//     }

//     return singleImages.length
//         ? singleImages
//         : multipleImages;
// };

// const uploadSubmissionImages = async (
//     files,
//     folder = "flora-digitalis/submissions"
// ) => {
//     const uploaded = [];

//     try {
//         for (let index = 0; index < files.length; index++) {
//             const file = files[index];

//             const result = await uploadToR2(file, folder);

//             uploaded.push({
//                 object_key: result.objectKey,
//                 original_name: file.originalname,
//                 mime_type: file.mimetype,
//                 file_size: file.size,
//                 sort_order: index,
//                 image_url: result.publicUrl
//             });
//         }

//         return uploaded;
//     } catch (error) {
//         // Remove objects uploaded before a later upload failed.
//         const keys = uploaded.map((image) => image.object_key);

//         if (keys.length) {
//             try {
//                 await deleteManyFromR2(keys);
//             } catch (cleanupError) {
//                 console.error(
//                     "R2 upload cleanup failed:",
//                     cleanupError
//                 );
//             }
//         }

//         throw error;
//     }
// };

// const insertSubmissionImages = async (
//     connection,
//     submissionId,
//     images
// ) => {
//     for (const image of images) {
//         await connection.query(
//             `INSERT INTO botanist_submission_images
//             (
//                 submission_id,
//                 object_key,
//                 original_name,
//                 mime_type,
//                 file_size,
//                 sort_order
//             )
//             VALUES (?, ?, ?, ?, ?, ?)`,
//             [
//                 submissionId,
//                 image.object_key,
//                 image.original_name,
//                 image.mime_type,
//                 image.file_size,
//                 image.sort_order
//             ]
//         );
//     }
// };

// const getSubmissionImages = async (submissionIds) => {
//     if (!submissionIds.length) {
//         return {};
//     }

//     const placeholders = submissionIds.map(() => "?").join(",");

//     const [rows] = await db.query(
//         `SELECT
//             id,
//             submission_id,
//             object_key,
//             original_name,
//             mime_type,
//             file_size,
//             sort_order,
//             created_at
//          FROM botanist_submission_images
//          WHERE submission_id IN (${placeholders})
//          ORDER BY sort_order ASC, id ASC`,
//         submissionIds
//     );

//     const grouped = {};

//     for (const row of rows) {
//         if (!grouped[row.submission_id]) {
//             grouped[row.submission_id] = [];
//         }

//         const baseUrl = process.env.R2_PUBLIC_BASE_URL
//             ?.replace(/\/+$/, "");

//         grouped[row.submission_id].push({
//             ...row,
//             image_url: baseUrl
//                 ? `${baseUrl}/${row.object_key}`
//                 : null
//         });
//     }

//     return grouped;
// };

// const removeUnreferencedR2Objects = async (objectKeys) => {
//     const uniqueKeys = [...new Set(objectKeys.filter(Boolean))];

//     const safeToDelete = [];

//     for (const objectKey of uniqueKeys) {
//         const [references] = await db.query(
//             `SELECT object_key
//              FROM botanist_submission_images
//              WHERE object_key = ?

//              UNION ALL

//              SELECT object_key
//              FROM herbarium_data_images
//              WHERE object_key = ?

//              LIMIT 1`,
//             [objectKey, objectKey]
//         );

//         if (references.length === 0) {
//             safeToDelete.push(objectKey);
//         }
//     }

//     if (safeToDelete.length) {
//         await deleteManyFromR2(safeToDelete);
//     }
// };

// const getSubmissionValues = (body) => {
//     const {
//         name,
//         family,
//         location_code,
//         collection_no,
//         habitat,
//         habit,
//         flower_color,
//         collector_name,
//         collection_group_members,
//         collection_date,
//         locality,
//         latitude,
//         longitude,
//         submission_reason,
//         altitude,
//         ai_identified,
//         ai_confidence
//     } = body;

//     const { genus, species } = parseTaxonomyName(name);

//     return {
//         name: genus,
//         species,
//         family: family?.trim() || null,
//         location_code: location_code || null,
//         collection_no: collection_no || null,
//         habitat: habitat || null,
//         habit: habit || null,
//         flower_color: flower_color || null,
//         collector_name: collector_name || null,
//         collection_group_members:
//             collection_group_members || null,
//         collection_date: collection_date || null,
//         locality: locality || null,
//         latitude: parseCoordinateToDecimal(latitude),
//         longitude: parseCoordinateToDecimal(longitude),
//         submission_reason: submission_reason || null,
//         altitude: altitude || null,
//         ai_identified:
//             ai_identified === true ||
//             ai_identified === "true" ||
//             ai_identified === "1",
//         ai_confidence:
//             ai_confidence === "" ||
//             ai_confidence === undefined
//                 ? null
//                 : ai_confidence
//     };
// };

// const validatePendingSubmission = (values) => {
//     if (!values.name) {
//         return "Plant scientific name is required.";
//     }

//     if (!values.family) {
//         return "Family is required.";
//     }

//     return null;
// };

// // =====================================================
// // CREATE SUBMISSION
// // =====================================================

// const createSubmission = async (req, res) => {
//     let uploadedImages = [];

//     try {
//         if (!req.user || req.user.role !== "botanist") {
//             return res.status(403).json({
//                 success: false,
//                 message: "Only botanists can create submissions."
//             });
//         }

//         const botanistId = req.user.userId;
//         const values = getSubmissionValues(req.body);

//         const validationError =
//             validatePendingSubmission(values);

//         if (validationError) {
//             return res.status(400).json({
//                 success: false,
//                 message: validationError
//             });
//         }

//         const files = getUploadedFiles(req);

//         uploadedImages = await uploadSubmissionImages(
//             files,
//             "flora-digitalis/submissions"
//         );

//         const imageUrl =
//             uploadedImages[0]?.image_url || null;

//         const connection = await db.getConnection();

//         try {
//             await connection.beginTransaction();

//             const [result] = await connection.query(
//                 `INSERT INTO botanist_submissions
//                 (
//                     botanist_id,
//                     name,
//                     family,
//                     species,
//                     location_code,
//                     collection_no,
//                     habitat,
//                     habit,
//                     flower_color,
//                     collector_name,
//                     collection_group_members,
//                     collection_date,
//                     locality,
//                     latitude,
//                     longitude,
//                     ai_identified,
//                     ai_confidence,
//                     image_url,
//                     status,
//                     submission_reason,
//                     altitude
//                 )
//                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
//                 [
//                     botanistId,
//                     values.name,
//                     values.family,
//                     values.species,
//                     values.location_code,
//                     values.collection_no,
//                     values.habitat,
//                     values.habit,
//                     values.flower_color,
//                     values.collector_name,
//                     values.collection_group_members,
//                     values.collection_date,
//                     values.locality,
//                     values.latitude,
//                     values.longitude,
//                     values.ai_identified,
//                     values.ai_confidence,
//                     imageUrl,
//                     values.submission_reason,
//                     values.altitude
//                 ]
//             );

//             await insertSubmissionImages(
//                 connection,
//                 result.insertId,
//                 uploadedImages
//             );

//             await connection.commit();

//             return res.status(201).json({
//                 success: true,
//                 message: "Submission created successfully.",
//                 submissionId: result.insertId,
//                 imageUrl,
//                 images: uploadedImages.map((image) => ({
//                     object_key: image.object_key,
//                     image_url: image.image_url
//                 }))
//             });
//         } catch (error) {
//             await connection.rollback();
//             throw error;
//         } finally {
//             connection.release();
//         }
//     } catch (error) {
//         if (uploadedImages.length) {
//             try {
//                 await removeUnreferencedR2Objects(
//                     uploadedImages.map((image) => image.object_key)
//                 );
//             } catch (cleanupError) {
//                 console.error("R2 cleanup error:", cleanupError);
//             }
//         }

//         console.error("Create Submission Error:", error);

//         return res.status(error.statusCode || 500).json({
//             success: false,
//             message: error.message || "Failed to create submission."
//         });
//     }
// };

// // =====================================================
// // SAVE DRAFT
// // =====================================================

// const saveDraft = async (req, res) => {
//     let uploadedImages = [];

//     try {
//         if (!req.user || req.user.role !== "botanist") {
//             return res.status(403).json({
//                 success: false,
//                 message: "Only botanists can save drafts."
//             });
//         }

//         const values = getSubmissionValues(req.body);
//         const files = getUploadedFiles(req);

//         uploadedImages = await uploadSubmissionImages(
//             files,
//             "flora-digitalis/drafts"
//         );

//         const imageUrl =
//             uploadedImages[0]?.image_url || null;

//         const connection = await db.getConnection();

//         try {
//             await connection.beginTransaction();

//             const [result] = await connection.query(
//                 `INSERT INTO botanist_submissions
//                 (
//                     botanist_id,
//                     name,
//                     family,
//                     species,
//                     location_code,
//                     collection_no,
//                     habitat,
//                     habit,
//                     flower_color,
//                     collector_name,
//                     collection_group_members,
//                     collection_date,
//                     locality,
//                     latitude,
//                     longitude,
//                     ai_identified,
//                     ai_confidence,
//                     image_url,
//                     status,
//                     submission_reason,
//                     altitude
//                 )
//                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?)`,
//                 [
//                     req.user.userId,
//                     values.name,
//                     values.family,
//                     values.species,
//                     values.location_code,
//                     values.collection_no,
//                     values.habitat,
//                     values.habit,
//                     values.flower_color,
//                     values.collector_name,
//                     values.collection_group_members,
//                     values.collection_date,
//                     values.locality,
//                     values.latitude,
//                     values.longitude,
//                     values.ai_identified,
//                     values.ai_confidence,
//                     imageUrl,
//                     values.submission_reason,
//                     values.altitude
//                 ]
//             );

//             await insertSubmissionImages(
//                 connection,
//                 result.insertId,
//                 uploadedImages
//             );

//             await connection.commit();

//             return res.status(201).json({
//                 success: true,
//                 message: "Draft saved successfully.",
//                 draftId: result.insertId,
//                 imageUrl
//             });
//         } catch (error) {
//             await connection.rollback();
//             throw error;
//         } finally {
//             connection.release();
//         }
//     } catch (error) {
//         if (uploadedImages.length) {
//             try {
//                 await removeUnreferencedR2Objects(
//                     uploadedImages.map((image) => image.object_key)
//                 );
//             } catch (cleanupError) {
//                 console.error("R2 cleanup error:", cleanupError);
//             }
//         }

//         console.error("Save Draft Error:", error);

//         return res.status(error.statusCode || 500).json({
//             success: false,
//             message: error.message || "Failed to save draft."
//         });
//     }
// };

// // =====================================================
// // UPDATE EXISTING DRAFT
// // =====================================================

// const updateDraft = async (req, res) => {
//     let uploadedImages = [];

//     try {
//         if (!req.user || req.user.role !== "botanist") {
//             return res.status(403).json({
//                 success: false,
//                 message: "Only botanists can edit drafts."
//             });
//         }

//         const { id } = req.params;
//         const values = getSubmissionValues(req.body);

//         const targetStatus =
//             req.body.targetStatus === "pending"
//                 ? "pending"
//                 : "draft";

//         if (targetStatus === "pending") {
//             const validationError =
//                 validatePendingSubmission(values);

//             if (validationError) {
//                 return res.status(400).json({
//                     success: false,
//                     message: validationError
//                 });
//             }
//         }

//         const files = getUploadedFiles(req);

//         let retainedImageIds;

//         if (req.body.existingImageIds !== undefined) {
//             try {
//                 retainedImageIds = JSON.parse(
//                     req.body.existingImageIds
//                 );

//                 if (
//                     !Array.isArray(retainedImageIds) ||
//                     retainedImageIds.some(
//                         (imageId) => !Number.isInteger(Number(imageId))
//                     )
//                 ) {
//                     throw new Error("Invalid image ID list.");
//                 }

//                 retainedImageIds = retainedImageIds.map(Number);
//             } catch {
//                 return res.status(400).json({
//                     success: false,
//                     message: "existingImageIds must be a JSON array of image IDs."
//                 });
//             }
//         }

//         uploadedImages = await uploadSubmissionImages(
//             files,
//             "flora-digitalis/submissions"
//         );

//         const connection = await db.getConnection();
//         let removedObjectKeys = [];

//         try {
//             await connection.beginTransaction();

//             const [rows] = await connection.query(
//                 `SELECT *
//                  FROM botanist_submissions
//                  WHERE id = ? AND botanist_id = ?
//                  FOR UPDATE`,
//                 [id, req.user.userId]
//             );

//             if (!rows.length) {
//                 await connection.rollback();

//                 return res.status(404).json({
//                     success: false,
//                     message: "Draft not found."
//                 });
//             }

//             if (rows[0].status !== "draft") {
//                 await connection.rollback();

//                 return res.status(400).json({
//                     success: false,
//                     message: "Only draft submissions can be edited."
//                 });
//             }

//             const [currentImages] = await connection.query(
//                 `SELECT id, object_key
//                  FROM botanist_submission_images
//                  WHERE submission_id = ?`,
//                 [id]
//             );

//             const keepIds =
//                 retainedImageIds === undefined
//                     ? currentImages.map((image) => image.id)
//                     : retainedImageIds;

//             const validIds = currentImages
//                 .filter((image) => keepIds.includes(Number(image.id)))
//                 .map((image) => Number(image.id));

//             if (validIds.length !== keepIds.length) {
//                 await connection.rollback();

//                 return res.status(400).json({
//                     success: false,
//                     message: "One or more retained image IDs are invalid."
//                 });
//             }

//             removedObjectKeys = currentImages
//                 .filter(
//                     (image) => !keepIds.includes(Number(image.id))
//                 )
//                 .map((image) => image.object_key);

//             if (removedObjectKeys.length) {
//                 const placeholders =
//                     removedObjectKeys.map(() => "?").join(",");

//                 await connection.query(
//                     `DELETE FROM botanist_submission_images
//                      WHERE submission_id = ?
//                      AND object_key IN (${placeholders})`,
//                     [id, ...removedObjectKeys]
//                 );
//             }

//             const [remainingImages] = await connection.query(
//                 `SELECT object_key
//                  FROM botanist_submission_images
//                  WHERE submission_id = ?
//                  ORDER BY sort_order ASC, id ASC`,
//                 [id]
//             );

//             const firstImageUrl =
//                 uploadedImages[0]?.image_url ||
//                 (
//                     remainingImages[0]
//                         ? `${process.env.R2_PUBLIC_BASE_URL.replace(/\/+$/, "")}/${remainingImages[0].object_key}`
//                         : null
//                 );

//             await connection.query(
//                 `UPDATE botanist_submissions
//                  SET
//                     name = ?,
//                     family = ?,
//                     species = ?,
//                     location_code = ?,
//                     collection_no = ?,
//                     habitat = ?,
//                     habit = ?,
//                     flower_color = ?,
//                     collector_name = ?,
//                     collection_group_members = ?,
//                     collection_date = ?,
//                     locality = ?,
//                     latitude = ?,
//                     longitude = ?,
//                     ai_identified = ?,
//                     ai_confidence = ?,
//                     image_url = ?,
//                     submission_reason = ?,
//                     altitude = ?,
//                     status = ?,
//                     rejection_reason = NULL,
//                     reviewed_by = NULL,
//                     reviewed_at = NULL
//                  WHERE id = ? AND botanist_id = ?`,
//                 [
//                     values.name,
//                     values.family,
//                     values.species,
//                     values.location_code,
//                     values.collection_no,
//                     values.habitat,
//                     values.habit,
//                     values.flower_color,
//                     values.collector_name,
//                     values.collection_group_members,
//                     values.collection_date,
//                     values.locality,
//                     values.latitude,
//                     values.longitude,
//                     values.ai_identified,
//                     values.ai_confidence,
//                     firstImageUrl,
//                     values.submission_reason,
//                     values.altitude,
//                     targetStatus,
//                     id,
//                     req.user.userId
//                 ]
//             );

//             const nextSortOrder = remainingImages.length;

//             for (let index = 0; index < uploadedImages.length; index++) {
//                 const image = uploadedImages[index];

//                 await connection.query(
//                     `INSERT INTO botanist_submission_images
//                     (
//                         submission_id,
//                         object_key,
//                         original_name,
//                         mime_type,
//                         file_size,
//                         sort_order
//                     )
//                     VALUES (?, ?, ?, ?, ?, ?)`,
//                     [
//                         id,
//                         image.object_key,
//                         image.original_name,
//                         image.mime_type,
//                         image.file_size,
//                         nextSortOrder + index
//                     ]
//                 );
//             }

//             await connection.commit();
//         } catch (error) {
//             await connection.rollback();
//             throw error;
//         } finally {
//             connection.release();
//         }

//         if (removedObjectKeys.length) {
//             try {
//                 await removeUnreferencedR2Objects(
//                     removedObjectKeys
//                 );
//             } catch (cleanupError) {
//                 console.error(
//                     "Removed image cleanup error:",
//                     cleanupError
//                 );
//             }
//         }

//         return res.status(200).json({
//             success: true,
//             message:
//                 targetStatus === "pending"
//                     ? "Draft updated and submitted for review."
//                     : "Draft updated successfully.",
//             submissionId: Number(id),
//             status: targetStatus
//         });
//     } catch (error) {
//         if (uploadedImages.length) {
//             try {
//                 await removeUnreferencedR2Objects(
//                     uploadedImages.map((image) => image.object_key)
//                 );
//             } catch (cleanupError) {
//                 console.error("R2 cleanup error:", cleanupError);
//             }
//         }

//         console.error("Update Draft Error:", error);

//         return res.status(error.statusCode || 500).json({
//             success: false,
//             message: error.message || "Failed to update draft."
//         });
//     }
// };

// // =====================================================
// // DELETE DRAFT
// // =====================================================

// const deleteDraft = async (req, res) => {
//     try {
//         if (!req.user || req.user.role !== "botanist") {
//             return res.status(403).json({
//                 success: false,
//                 message: "Only botanists can delete drafts."
//             });
//         }

//         const { id } = req.params;

//         const connection = await db.getConnection();
//         let objectKeys = [];

//         try {
//             await connection.beginTransaction();

//             const [rows] = await connection.query(
//                 `SELECT id, status
//                  FROM botanist_submissions
//                  WHERE id = ? AND botanist_id = ?
//                  FOR UPDATE`,
//                 [id, req.user.userId]
//             );

//             if (!rows.length) {
//                 await connection.rollback();

//                 return res.status(404).json({
//                     success: false,
//                     message: "Draft not found."
//                 });
//             }

//             if (rows[0].status !== "draft") {
//                 await connection.rollback();

//                 return res.status(400).json({
//                     success: false,
//                     message: "Only draft submissions can be deleted."
//                 });
//             }

//             const [images] = await connection.query(
//                 `SELECT object_key
//                  FROM botanist_submission_images
//                  WHERE submission_id = ?`,
//                 [id]
//             );

//             objectKeys = images.map((image) => image.object_key);

//             await connection.query(
//                 `DELETE FROM botanist_submissions
//                  WHERE id = ? AND botanist_id = ?`,
//                 [id, req.user.userId]
//             );

//             await connection.commit();
//         } catch (error) {
//             await connection.rollback();
//             throw error;
//         } finally {
//             connection.release();
//         }

//         // DB deletion happens first. Delete only objects no longer referenced.
//         try {
//             await removeUnreferencedR2Objects(objectKeys);
//         } catch (cleanupError) {
//             console.error(
//                 "Draft deleted, but R2 cleanup failed:",
//                 cleanupError
//             );
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Draft deleted successfully."
//         });
//     } catch (error) {
//         console.error("Delete Draft Error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Failed to delete draft.",
//             error: error.message
//         });
//     }
// };

// // =====================================================
// // GET MY SUBMISSIONS
// // =====================================================

// const getMySubmissions = async (req, res) => {
//     try {
//         if (!req.user || req.user.role !== "botanist") {
//             return res.status(403).json({
//                 success: false,
//                 message: "Only botanists can view their submissions."
//             });
//         }

//         const [submissions] = await db.query(
//             `SELECT *
//              FROM botanist_submissions
//              WHERE botanist_id = ?
//              ORDER BY created_at DESC`,
//             [req.user.userId]
//         );

//         const imagesBySubmission = await getSubmissionImages(
//             submissions.map((submission) => submission.id)
//         );

//         const result = submissions.map((submission) => ({
//             ...submission,
//             images: imagesBySubmission[submission.id] || []
//         }));

//         return res.status(200).json({
//             success: true,
//             submissions: result
//         });
//     } catch (error) {
//         console.error("Get My Submissions Error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Failed to fetch submissions.",
//             error: error.message
//         });
//     }
// };

// // =====================================================
// // GET ALL SUBMISSIONS FOR ADMIN
// // =====================================================

// const getAllSubmissionsForAdmin = async (req, res) => {
//     try {
//         if (!req.user || req.user.role !== "admin") {
//             return res.status(403).json({
//                 success: false,
//                 message: "Admin privileges required."
//             });
//         }

//         const { status = "pending" } = req.query;

//         const allowedStatuses = [
//             "draft",
//             "pending",
//             "approved",
//             "rejected"
//         ];

//         if (!allowedStatuses.includes(status)) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid submission status."
//             });
//         }

//         const [submissions] = await db.query(
//             `SELECT
//                 bs.*,
//                 u.name AS botanist_name,
//                 u.email AS botanist_email
//              FROM botanist_submissions bs
//              LEFT JOIN users u ON bs.botanist_id = u.id
//              WHERE bs.status = ?
//              ORDER BY bs.created_at ASC`,
//             [status]
//         );

//         const imagesBySubmission = await getSubmissionImages(
//             submissions.map((submission) => submission.id)
//         );

//         const result = submissions.map((submission) => ({
//             ...submission,
//             images: imagesBySubmission[submission.id] || []
//         }));

//         return res.status(200).json({
//             success: true,
//             count: result.length,
//             submissions: result
//         });
//     } catch (error) {
//         console.error("Get All Submissions Error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Failed to fetch submissions for admin review.",
//             error: error.message
//         });
//     }
// };

// // =====================================================
// // APPROVE SUBMISSION
// // =====================================================

// const approveSubmission = async (req, res) => {
//     if (!req.user || req.user.role !== "admin") {
//         return res.status(403).json({
//             success: false,
//             message: "Admin privileges required."
//         });
//     }

//     const connection = await db.getConnection();

//     try {
//         const { id } = req.params;

//         await connection.beginTransaction();

//         const [submissions] = await connection.query(
//             `SELECT *
//              FROM botanist_submissions
//              WHERE id = ?
//              FOR UPDATE`,
//             [id]
//         );

//         if (!submissions.length) {
//             await connection.rollback();

//             return res.status(404).json({
//                 success: false,
//                 message: "Submission not found."
//             });
//         }

//         const submission = submissions[0];

//         if (submission.status !== "pending") {
//             await connection.rollback();

//             return res.status(400).json({
//                 success: false,
//                 message: "Only pending submissions can be approved."
//             });
//         }

//         const [submissionImages] = await connection.query(
//             `SELECT *
//              FROM botanist_submission_images
//              WHERE submission_id = ?
//              ORDER BY sort_order ASC, id ASC`,
//             [id]
//         );

//         // IMPORTANT:
//         // These are the actual columns in your herbarium_data table.
//         // location_code is intentionally not included because it does
//         // not exist in that table.
//         const [insertResult] = await connection.query(
//             `INSERT INTO herbarium_data
//             (
//                 specimen_id_gh_number,
//                 altitude,
//                 collection_no,
//                 name,
//                 species,
//                 family,
//                 habit,
//                 flower_color,
//                 habitat,
//                 locality,
//                 collector_group_members,
//                 collector_name,
//                 date,
//                 image_url,
//                 latitude,
//                 longitude
//             )
//             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//             [
//                 Number(submission.id),
//                 submission.altitude || null,
//                 submission.collection_no || null,
//                 submission.name || null,
//                 submission.species || null,
//                 submission.family || null,
//                 submission.habit || null,
//                 submission.flower_color || null,
//                 submission.habitat || null,
//                 submission.locality || null,
//                 submission.collection_group_members || null,
//                 submission.collector_name || null,
//                 submission.collection_date
//                     ? String(submission.collection_date)
//                     : null,
//                 submission.image_url || null,
//                 submission.latitude || null,
//                 submission.longitude || null
//             ]
//         );

//         const herbariumId = insertResult.insertId;

//         for (const image of submissionImages) {
//             await connection.query(
//                 `INSERT INTO herbarium_data_images
//                 (
//                     herbarium_data_id,
//                     object_key,
//                     original_name,
//                     mime_type,
//                     file_size,
//                     sort_order
//                 )
//                 VALUES (?, ?, ?, ?, ?, ?)`,
//                 [
//                     herbariumId,
//                     image.object_key,
//                     image.original_name,
//                     image.mime_type,
//                     image.file_size,
//                     image.sort_order
//                 ]
//             );
//         }

//         await connection.query(
//             `UPDATE botanist_submissions
//              SET
//                 status = 'approved',
//                 reviewed_by = ?,
//                 reviewed_at = NOW()
//              WHERE id = ?`,
//             [req.user.userId || req.user.id, id]
//         );

//         await connection.commit();

//         return res.status(200).json({
//             success: true,
//             message: "Submission approved and transferred to the herbarium.",
//             herbariumId
//         });
//     } catch (error) {
//         await connection.rollback();

//         console.error("Approve Submission Error:", error);

//         return res.status(500).json({
//             success: false,
//             message:
//                 error.sqlMessage ||
//                 error.message ||
//                 "Failed to approve submission."
//         });
//     } finally {
//         connection.release();
//     }
// };

// // =====================================================
// // REJECT SUBMISSION
// // =====================================================

// const rejectSubmission = async (req, res) => {
//     try {
//         if (!req.user || req.user.role !== "admin") {
//             return res.status(403).json({
//                 success: false,
//                 message: "Admin privileges required."
//             });
//         }

//         const { id } = req.params;

//         const {
//             rejection_reason,
//             reviewer_comments
//         } = req.body;

//         const adminId = req.user.id || req.user.userId;

//         const finalReason =
//             rejection_reason || reviewer_comments || null;

//         const [submissions] = await db.query(
//             `SELECT
//                 bs.*,
//                 u.email AS botanist_email,
//                 u.name AS botanist_user_name
//              FROM botanist_submissions bs
//              LEFT JOIN users u ON bs.botanist_id = u.id
//              WHERE bs.id = ?`,
//             [id]
//         );

//         if (!submissions.length) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Submission not found."
//             });
//         }

//         if (submissions[0].status !== "pending") {
//             return res.status(400).json({
//                 success: false,
//                 message: "Only pending submissions can be rejected."
//             });
//         }

//         const submission = submissions[0];

//         await db.query(
//             `UPDATE botanist_submissions
//              SET
//                 status = 'rejected',
//                 rejection_reason = ?,
//                 reviewed_by = ?,
//                 reviewed_at = NOW()
//              WHERE id = ?`,
//             [finalReason, adminId, id]
//         );

//         if (submission.botanist_email) {
//             try {
//                 await sendSubmissionRejectionEmail(
//                     submission.botanist_email,
//                     submission.botanist_user_name || "Botanist",
//                     id,
//                     submission.name || "Specimen",
//                     finalReason
//                 );
//             } catch (emailError) {
//                 console.error(
//                     "Rejection email failed:",
//                     emailError
//                 );
//             }
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Submission rejected."
//         });
//     } catch (error) {
//         console.error("Reject Submission Error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Failed to reject submission.",
//             error: error.message
//         });
//     }
// };

// module.exports = {
//     createSubmission,
//     saveDraft,
//     updateDraft,
//     deleteDraft,
//     getMySubmissions,
//     getAllSubmissionsForAdmin,
//     approveSubmission,
//     rejectSubmission
// };





const db = require("../config/db");
const {
    uploadToR2,
    deleteManyFromR2
} = require("../config/r2");
const {
    sendSubmissionRejectionEmail
} = require("../services/rejectionEmail");

// =====================================================
// HELPERS
// =====================================================

const parseTaxonomyName = (inputName) => {
    if (!inputName) {
        return { genus: null, species: null };
    }

    const parts = String(inputName).trim().split(/\s+/);

    if (parts.length === 1) {
        return { genus: parts[0], species: null };
    }

    return {
        genus: parts.slice(0, -1).join(" "),
        species: parts[parts.length - 1]
    };
};

const parseCoordinateToDecimal = (coordinate) => {
    if (
        coordinate === null ||
        coordinate === undefined ||
        String(coordinate).trim() === ""
    ) {
        return null;
    }

    const value = String(coordinate).trim();

    if (!Number.isNaN(Number(value))) {
        return Number(value);
    }

    const dmsRegex = /(\d+)\s*°\s*(\d+)\s*[′']\s*([\d.]+)/;
    const match = value.match(dmsRegex);

    if (match) {
        const degrees = Number(match[1]);
        const minutes = Number(match[2]);
        const seconds = Number(match[3]);

        let decimal =
            degrees + minutes / 60 + seconds / 3600;

        if (/[SW]/i.test(value)) {
            decimal *= -1;
        }

        return Number(decimal.toFixed(7));
    }

    const sanitized = value.replace(/[^0-9.-]/g, "");
    const parsed = Number(sanitized);

    return Number.isFinite(parsed) ? parsed : null;
};

const getPublicImageUrl = (objectKey) => {
    const baseUrl = process.env.R2_PUBLIC_BASE_URL
        ?.replace(/\/+$/, "");

    if (!baseUrl || !objectKey) {
        return null;
    }

    return `${baseUrl}/${objectKey}`;
};

const createHttpError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

const getBotanistId = (req) => {
    return req.user?.id || req.user?.userId || null;
};

const sendError = (res, error, message) => {
    console.error(message, error);

    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || message
    });
};

/**
 * AI submission:
 *   req.files.image -> maximum 1 image
 *
 * Manual submission:
 *   req.files.images -> maximum 5 images
 */
const getUploadedFiles = (req, isAiSubmission) => {
    const singleImages = req.files?.image || [];
    const multipleImages = req.files?.images || [];

    if (singleImages.length && multipleImages.length) {
        throw createHttpError(
            "Use image for AI submissions or images for manual submissions, not both."
        );
    }

    if (isAiSubmission) {
        if (multipleImages.length) {
            throw createHttpError(
                "AI submissions must use the image field."
            );
        }

        if (singleImages.length > 1) {
            throw createHttpError(
                "AI submissions can contain only one image."
            );
        }

        return singleImages;
    }

    if (singleImages.length) {
        throw createHttpError(
            "Manual submissions must use the images field."
        );
    }

    if (multipleImages.length > 5) {
        throw createHttpError(
            "Manual submissions can contain a maximum of five images."
        );
    }

    return multipleImages;
};

/**
 * Upload files to R2.
 *
 * The second argument is an object-key prefix, not a bucket name.
 * Example: submissions/15
 *
 * Expected r2.js interface:
 * uploadToR2(file, folder) => { objectKey, publicUrl }
 */
const uploadSubmissionImages = async (files, folder) => {
    const uploaded = [];

    try {
        for (let index = 0; index < files.length; index++) {
            const file = files[index];

            const result = await uploadToR2(file, folder);

            if (!result?.objectKey || !result?.publicUrl) {
                throw new Error(
                    "R2 upload did not return objectKey and publicUrl."
                );
            }

            uploaded.push({
                object_key: result.objectKey,
                original_name: file.originalname,
                mime_type: file.mimetype,
                file_size: file.size,
                sort_order: index,
                image_url: result.publicUrl
            });
        }

        return uploaded;
    } catch (error) {
        const uploadedKeys = uploaded.map(
            (image) => image.object_key
        );

        if (uploadedKeys.length) {
            try {
                await deleteManyFromR2(uploadedKeys);
            } catch (cleanupError) {
                console.error(
                    "Failed to clean up partially uploaded R2 files:",
                    cleanupError
                );
            }
        }

        throw error;
    }
};

const insertSubmissionImages = async (
    connection,
    submissionId,
    images
) => {
    for (const image of images) {
        await connection.query(
            `INSERT INTO botanist_submission_images
            (
                submission_id,
                object_key,
                original_name,
                mime_type,
                file_size,
                sort_order
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                submissionId,
                image.object_key,
                image.original_name,
                image.mime_type,
                image.file_size,
                image.sort_order
            ]
        );
    }
};

const getSubmissionImages = async (submissionIds) => {
    if (!submissionIds.length) {
        return {};
    }

    const placeholders = submissionIds.map(() => "?").join(",");

    const [rows] = await db.query(
        `SELECT
            id,
            submission_id,
            object_key,
            original_name,
            mime_type,
            file_size,
            sort_order,
            created_at
         FROM botanist_submission_images
         WHERE submission_id IN (${placeholders})
         ORDER BY sort_order ASC, id ASC`,
        submissionIds
    );

    const grouped = {};

    for (const row of rows) {
        if (!grouped[row.submission_id]) {
            grouped[row.submission_id] = [];
        }

        grouped[row.submission_id].push({
            ...row,
            image_url: getPublicImageUrl(row.object_key)
        });
    }

    return grouped;
};

/**
 * Delete an R2 object only if neither table references it.
 *
 * Approved herbarium records reuse the same R2 object keys
 * as their original botanist submissions.
 */
const removeUnreferencedR2Objects = async (objectKeys) => {
    const uniqueKeys = [
        ...new Set(objectKeys.filter(Boolean))
    ];

    const safeToDelete = [];

    for (const objectKey of uniqueKeys) {
        const [references] = await db.query(
            `SELECT object_key
             FROM botanist_submission_images
             WHERE object_key = ?

             UNION ALL

             SELECT object_key
             FROM herbarium_data_images
             WHERE object_key = ?

             LIMIT 1`,
            [objectKey, objectKey]
        );

        if (!references.length) {
            safeToDelete.push(objectKey);
        }
    }

    if (safeToDelete.length) {
        await deleteManyFromR2(safeToDelete);
    }
};

const getSubmissionValues = (body) => {
    const {
        name,
        family,
        species,
        location_code,
        collection_no,
        habitat,
        habit,
        flower_color,
        collector_name,
        collection_group_members,
        collection_date,
        locality,
        latitude,
        longitude,
        submission_reason,
        altitude,
        ai_identified,
        ai_confidence
    } = body;

    const parsedName = parseTaxonomyName(name);

    const confidence =
        ai_confidence === "" ||
        ai_confidence === undefined ||
        ai_confidence === null
            ? null
            : Number(ai_confidence);

    return {
        name: parsedName.genus,

        species:
            species?.trim() || parsedName.species,

        family: family?.trim() || null,
        location_code: location_code || null,
        collection_no: collection_no || null,
        habitat: habitat || null,
        habit: habit || null,
        flower_color: flower_color || null,
        collector_name: collector_name || null,

        collection_group_members:
            collection_group_members || null,

        collection_date:
            collection_date?.trim() || null,

        locality: locality || null,

        latitude: parseCoordinateToDecimal(latitude),
        longitude: parseCoordinateToDecimal(longitude),

        submission_reason: submission_reason || null,
        altitude: altitude || null,

        ai_identified:
            ai_identified === true ||
            ai_identified === "true" ||
            ai_identified === "1",

        ai_confidence:
            confidence !== null && Number.isFinite(confidence)
                ? confidence
                : null
    };
};

const validatePendingSubmission = (values) => {
    if (!values.name) {
        return "Plant scientific name is required.";
    }

    if (!values.family) {
        return "Plant family is required.";
    }

    return null;
};

const getLegacyImageFallback = (submission) => {
    if (!submission.image_url) {
        return [];
    }

    return [{
        id: null,
        object_key: null,
        image_url: submission.image_url,
        original_name: null,
        mime_type: null,
        file_size: null,
        sort_order: 0,
        legacy: true
    }];
};

// =====================================================
// 1. CREATE NEW SUBMISSION
// POST /api/submissions
// =====================================================

const createSubmission = async (req, res) => {
    let connection;
    let uploadedImages = [];

    try {
        const botanistId = getBotanistId(req);

        if (!botanistId) {
            throw createHttpError("Authentication required.", 401);
        }

        const values = getSubmissionValues(req.body);

        const validationError = validatePendingSubmission(values);

        if (validationError) {
            throw createHttpError(validationError);
        }

        const files = getUploadedFiles(
            req,
            values.ai_identified
        );

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [insertResult] = await connection.query(
            `INSERT INTO botanist_submissions
            (
                botanist_id,
                name,
                family,
                species,
                location_code,
                collection_no,
                habitat,
                habit,
                flower_color,
                collector_name,
                collection_group_members,
                collection_date,
                locality,
                ai_identified,
                ai_confidence,
                status,
                latitude,
                longitude,
                submission_reason,
                altitude
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?, ?)`,
            [
                botanistId,
                values.name,
                values.family,
                values.species,
                values.location_code,
                values.collection_no,
                values.habitat,
                values.habit,
                values.flower_color,
                values.collector_name,
                values.collection_group_members,
                values.collection_date,
                values.locality,
                values.ai_identified ? 1 : 0,
                values.ai_confidence,
                values.latitude,
                values.longitude,
                values.submission_reason,
                values.altitude
            ]
        );

        const submissionId = insertResult.insertId;

        uploadedImages = await uploadSubmissionImages(
            files,
            `submissions/${botanistId}`
        );

        await insertSubmissionImages(
            connection,
            submissionId,
            uploadedImages
        );

        const firstImageUrl =
            uploadedImages[0]?.image_url || null;

        await connection.query(
            `UPDATE botanist_submissions
             SET image_url = ?
             WHERE id = ?`,
            [firstImageUrl, submissionId]
        );

        await connection.commit();

        return res.status(201).json({
            success: true,
            message: "Submission created successfully.",
            submissionId
        });
    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        if (uploadedImages.length) {
            try {
                await removeUnreferencedR2Objects(
                    uploadedImages.map((image) => image.object_key)
                );
            } catch (cleanupError) {
                console.error(
                    "R2 cleanup after failed submission:",
                    cleanupError
                );
            }
        }

        return sendError(
            res,
            error,
            "Failed to create submission."
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// =====================================================
// 2. SAVE NEW DRAFT
// POST /api/submissions/draft
// =====================================================

const saveDraft = async (req, res) => {
    let connection;
    let uploadedImages = [];

    try {
        const botanistId = getBotanistId(req);

        if (!botanistId) {
            throw createHttpError("Authentication required.", 401);
        }

        const values = getSubmissionValues(req.body);

        const files = getUploadedFiles(
            req,
            values.ai_identified
        );

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [insertResult] = await connection.query(
            `INSERT INTO botanist_submissions
            (
                botanist_id,
                name,
                family,
                species,
                location_code,
                collection_no,
                habitat,
                habit,
                flower_color,
                collector_name,
                collection_group_members,
                collection_date,
                locality,
                ai_identified,
                ai_confidence,
                status,
                latitude,
                longitude,
                submission_reason,
                altitude
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', ?, ?, ?, ?)`,
            [
                botanistId,
                values.name,
                values.family,
                values.species,
                values.location_code,
                values.collection_no,
                values.habitat,
                values.habit,
                values.flower_color,
                values.collector_name,
                values.collection_group_members,
                values.collection_date,
                values.locality,
                values.ai_identified ? 1 : 0,
                values.ai_confidence,
                values.latitude,
                values.longitude,
                values.submission_reason,
                values.altitude
            ]
        );

        const submissionId = insertResult.insertId;

        uploadedImages = await uploadSubmissionImages(
            files,
            `drafts/${botanistId}`
        );

        await insertSubmissionImages(
            connection,
            submissionId,
            uploadedImages
        );

        await connection.query(
            `UPDATE botanist_submissions
             SET image_url = ?
             WHERE id = ?`,
            [
                uploadedImages[0]?.image_url || null,
                submissionId
            ]
        );

        await connection.commit();

        return res.status(201).json({
            success: true,
            message: "Draft saved successfully.",
            submissionId
        });
    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        if (uploadedImages.length) {
            try {
                await removeUnreferencedR2Objects(
                    uploadedImages.map((image) => image.object_key)
                );
            } catch (cleanupError) {
                console.error(
                    "R2 cleanup after failed draft:",
                    cleanupError
                );
            }
        }

        return sendError(
            res,
            error,
            "Failed to save draft."
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// =====================================================
// 3. UPDATE EXISTING DRAFT
// PUT /api/submissions/:id
//
// FormData:
// existingImageIds = JSON array of image IDs to retain
// targetStatus = "draft" or "pending"
// =====================================================

const updateDraft = async (req, res) => {
    let connection;
    let newlyUploadedImages = [];

    try {
        const botanistId = getBotanistId(req);
        const submissionId = Number(req.params.id);

        if (!botanistId) {
            throw createHttpError("Authentication required.", 401);
        }

        if (!Number.isInteger(submissionId) || submissionId <= 0) {
            throw createHttpError("Invalid submission ID.");
        }

        const targetStatus = req.body.targetStatus || "draft";

        if (!["draft", "pending"].includes(targetStatus)) {
            throw createHttpError(
                "Target status must be draft or pending."
            );
        }

        const values = getSubmissionValues(req.body);

        if (targetStatus === "pending") {
            const validationError = validatePendingSubmission(values);

            if (validationError) {
                throw createHttpError(validationError);
            }
        }

        const files = getUploadedFiles(
            req,
            values.ai_identified
        );

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [submissionRows] = await connection.query(
            `SELECT *
             FROM botanist_submissions
             WHERE id = ?
               AND botanist_id = ?
             FOR UPDATE`,
            [submissionId, botanistId]
        );

        if (!submissionRows.length) {
            throw createHttpError(
                "Submission not found or you do not have permission to edit it.",
                404
            );
        }

        const submission = submissionRows[0];

        if (submission.status !== "draft") {
            throw createHttpError(
                "Only draft submissions can be edited."
            );
        }

        // Prevent changing an AI submission into a manual submission
        // or a manual submission into an AI submission.
        const isAiSubmission = Boolean(submission.ai_identified);

        if (isAiSubmission !== values.ai_identified) {
            throw createHttpError(
                "The submission type cannot be changed while editing."
            );
        }

        const [currentImages] = await connection.query(
            `SELECT *
             FROM botanist_submission_images
             WHERE submission_id = ?
             ORDER BY sort_order ASC, id ASC`,
            [submissionId]
        );

        let existingImageIds;

        if (req.body.existingImageIds === undefined) {
            // If omitted, retain all current images.
            existingImageIds = currentImages.map(
                (image) => Number(image.id)
            );
        } else {
            try {
                existingImageIds =
                    typeof req.body.existingImageIds === "string"
                        ? JSON.parse(req.body.existingImageIds)
                        : req.body.existingImageIds;
            } catch {
                throw createHttpError(
                    "existingImageIds must be a valid JSON array."
                );
            }
        }

        if (!Array.isArray(existingImageIds)) {
            throw createHttpError(
                "existingImageIds must be an array."
            );
        }

        existingImageIds = [
            ...new Set(existingImageIds.map(Number))
        ];

        if (
            existingImageIds.some(
                (id) => !Number.isInteger(id) || id <= 0
            )
        ) {
            throw createHttpError(
                "One or more existing image IDs are invalid."
            );
        }

        const retainedImages = currentImages.filter(
            (image) => existingImageIds.includes(Number(image.id))
        );

        if (retainedImages.length !== existingImageIds.length) {
            throw createHttpError(
                "One or more selected images do not belong to this submission."
            );
        }

        const maxImages = isAiSubmission ? 1 : 5;
        const finalImageCount =
            retainedImages.length + files.length;

        if (finalImageCount > maxImages) {
            throw createHttpError(
                isAiSubmission
                    ? "AI submissions can contain only one image."
                    : "Manual submissions can contain a maximum of five images."
            );
        }

        const folder = isAiSubmission
            ? `submissions/${botanistId}`
            : `submissions/${botanistId}`;

        newlyUploadedImages = await uploadSubmissionImages(
            files,
            folder
        );

        const retainedIds = retainedImages.map(
            (image) => Number(image.id)
        );

        if (retainedIds.length) {
            const placeholders = retainedIds.map(() => "?").join(",");

            await connection.query(
                `DELETE FROM botanist_submission_images
                 WHERE submission_id = ?
                   AND id NOT IN (${placeholders})`,
                [submissionId, ...retainedIds]
            );
        } else {
            await connection.query(
                `DELETE FROM botanist_submission_images
                 WHERE submission_id = ?`,
                [submissionId]
            );
        }

        const nextSortOrder = retainedImages.length
            ? Math.max(
                ...retainedImages.map(
                    (image) => Number(image.sort_order)
                )
            ) + 1
            : 0;

        newlyUploadedImages = newlyUploadedImages.map(
            (image, index) => ({
                ...image,
                sort_order: nextSortOrder + index
            })
        );

        await insertSubmissionImages(
            connection,
            submissionId,
            newlyUploadedImages
        );

        const finalImages = [
            ...retainedImages,
            ...newlyUploadedImages
        ].sort(
            (a, b) => Number(a.sort_order) - Number(b.sort_order)
        );

        const firstImageUrl = finalImages.length
            ? (
                newlyUploadedImages.length &&
                finalImages[0].object_key ===
                    newlyUploadedImages[0].object_key
                    ? newlyUploadedImages[0].image_url
                    : getPublicImageUrl(finalImages[0].object_key)
            )
            : null;

        await connection.query(
            `UPDATE botanist_submissions
             SET
                name = ?,
                family = ?,
                species = ?,
                location_code = ?,
                collection_no = ?,
                habitat = ?,
                habit = ?,
                flower_color = ?,
                collector_name = ?,
                collection_group_members = ?,
                collection_date = ?,
                locality = ?,
                ai_confidence = ?,
                latitude = ?,
                longitude = ?,
                submission_reason = ?,
                altitude = ?,
                image_url = ?,
                status = ?,
                rejection_reason = NULL,
                reviewed_by = NULL,
                reviewed_at = NULL
             WHERE id = ?
               AND botanist_id = ?`,
            [
                values.name,
                values.family,
                values.species,
                values.location_code,
                values.collection_no,
                values.habitat,
                values.habit,
                values.flower_color,
                values.collector_name,
                values.collection_group_members,
                values.collection_date,
                values.locality,
                values.ai_confidence,
                values.latitude,
                values.longitude,
                values.submission_reason,
                values.altitude,
                firstImageUrl,
                targetStatus,
                submissionId,
                botanistId
            ]
        );

        await connection.commit();

        // Delete removed images only after the DB transaction commits.
        const retainedKeySet = new Set(
            retainedImages.map((image) => image.object_key)
        );

        const removedKeys = currentImages
            .filter(
                (image) => !retainedKeySet.has(image.object_key)
            )
            .map((image) => image.object_key);

        if (removedKeys.length) {
            try {
                await removeUnreferencedR2Objects(removedKeys);
            } catch (cleanupError) {
                console.error(
                    "Could not remove old R2 images:",
                    cleanupError
                );
            }
        }

        return res.status(200).json({
            success: true,
            message:
                targetStatus === "pending"
                    ? "Draft submitted for review successfully."
                    : "Draft updated successfully.",
            submissionId
        });
    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        if (newlyUploadedImages.length) {
            try {
                await removeUnreferencedR2Objects(
                    newlyUploadedImages.map(
                        (image) => image.object_key
                    )
                );
            } catch (cleanupError) {
                console.error(
                    "R2 cleanup after failed draft update:",
                    cleanupError
                );
            }
        }

        return sendError(
            res,
            error,
            "Failed to update draft."
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// =====================================================
// 4. DELETE DRAFT
// DELETE /api/submissions/:id
// =====================================================

const deleteDraft = async (req, res) => {
    let connection;

    try {
        const botanistId = getBotanistId(req);
        const submissionId = Number(req.params.id);

        if (!botanistId) {
            throw createHttpError("Authentication required.", 401);
        }

        if (!Number.isInteger(submissionId) || submissionId <= 0) {
            throw createHttpError("Invalid submission ID.");
        }

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [rows] = await connection.query(
            `SELECT id, status
             FROM botanist_submissions
             WHERE id = ?
               AND botanist_id = ?
             FOR UPDATE`,
            [submissionId, botanistId]
        );

        if (!rows.length) {
            throw createHttpError(
                "Submission not found or you do not have permission to delete it.",
                404
            );
        }

        if (rows[0].status !== "draft") {
            throw createHttpError(
                "You can only delete your own draft submissions."
            );
        }

        const [imageRows] = await connection.query(
            `SELECT object_key
             FROM botanist_submission_images
             WHERE submission_id = ?`,
            [submissionId]
        );

        const objectKeys = imageRows.map(
            (image) => image.object_key
        );

        await connection.query(
            `DELETE FROM botanist_submissions
             WHERE id = ?
               AND botanist_id = ?`,
            [submissionId, botanistId]
        );

        await connection.commit();

        // The FK cascade removes botanist_submission_images rows.
        // Do not remove objects referenced by approved herbarium data.
        if (objectKeys.length) {
            try {
                await removeUnreferencedR2Objects(objectKeys);
            } catch (cleanupError) {
                console.error(
                    "Could not remove draft R2 images:",
                    cleanupError
                );
            }
        }

        return res.status(200).json({
            success: true,
            message: "Draft deleted successfully."
        });
    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        return sendError(
            res,
            error,
            "Failed to delete draft."
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

// =====================================================
// 5. GET MY SUBMISSIONS
// GET /api/submissions/my
// =====================================================

const getMySubmissions = async (req, res) => {
    try {
        const botanistId = getBotanistId(req);

        if (!botanistId) {
            throw createHttpError("Authentication required.", 401);
        }

        const [submissions] = await db.query(
            `SELECT *
             FROM botanist_submissions
             WHERE botanist_id = ?
             ORDER BY created_at DESC`,
            [botanistId]
        );

        const imagesBySubmission = await getSubmissionImages(
            submissions.map((submission) => submission.id)
        );

        const result = submissions.map((submission) => {
            let images =
                imagesBySubmission[submission.id] || [];

            // Support older submissions that only have image_url.
            if (!images.length) {
                images = getLegacyImageFallback(submission);
            }

            return {
                ...submission,
                images
            };
        });

        return res.status(200).json({
            success: true,
            submissions: result
        });
    } catch (error) {
        return sendError(
            res,
            error,
            "Failed to retrieve your submissions."
        );
    }
};

// =====================================================
// 6. GET ALL SUBMISSIONS FOR ADMIN
// GET /api/submissions/admin/all
// =====================================================

const getAllSubmissionsForAdmin = async (req, res) => {
    try {
        const [submissions] = await db.query(
            `SELECT
                bs.*,
                u.name AS botanist_name,
                u.email AS botanist_email
             FROM botanist_submissions bs
             LEFT JOIN users u
                ON bs.botanist_id = u.id
             ORDER BY bs.created_at DESC`
        );

        const imagesBySubmission = await getSubmissionImages(
            submissions.map((submission) => submission.id)
        );

        const result = submissions.map((submission) => {
            let images =
                imagesBySubmission[submission.id] || [];

            if (!images.length) {
                images = getLegacyImageFallback(submission);
            }

            return {
                ...submission,
                images
            };
        });

        return res.status(200).json({
            success: true,
            submissions: result
        });
    } catch (error) {
        return sendError(
            res,
            error,
            "Failed to retrieve submissions for admin."
        );
    }
};

// =====================================================
// 7. APPROVE SUBMISSION
// PUT /api/submissions/admin/approve/:id
//
// Copies image metadata to herbarium_data_images.
// Does NOT upload the image files again.
// =====================================================

const approveSubmission = async (req, res) => {
    let connection;
    let ghNumberLockAcquired = false;

    const ghNumberLockName = "flora_herbarium_gh_number_lock";

    try {
        const submissionId = Number(req.params.id);
        const reviewerId = getBotanistId(req);

        if (!Number.isInteger(submissionId) || submissionId <= 0) {
            throw createHttpError("Invalid submission ID.");
        }

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [submissionRows] = await connection.query(
            `SELECT *
             FROM botanist_submissions
             WHERE id = ?
             FOR UPDATE`,
            [submissionId]
        );

        if (!submissionRows.length) {
            throw createHttpError("Submission not found.", 404);
        }

        const submission = submissionRows[0];

        if (submission.status !== "pending") {
            throw createHttpError(
                "Only pending submissions can be approved."
            );
        }

        const [imageRows] = await connection.query(
            `SELECT *
             FROM botanist_submission_images
             WHERE submission_id = ?
             ORDER BY sort_order ASC, id ASC`,
            [submissionId]
        );

        // Use a database advisory lock so two simultaneous approvals
        // cannot allocate the same next GH number.
        const [lockRows] = await connection.query(
            "SELECT GET_LOCK(?, 10) AS lock_acquired",
            [ghNumberLockName]
        );

        if (Number(lockRows[0]?.lock_acquired) !== 1) {
            throw createHttpError(
                "Could not allocate a unique herbarium GH number. Please try again.",
                503
            );
        }

        ghNumberLockAcquired = true;

        const [maxRows] = await connection.query(
            `SELECT COALESCE(MAX(specimen_id_gh_number), 0) AS max_gh_number
             FROM herbarium_data`
        );

        const nextGhNumber =
            Number(maxRows[0].max_gh_number) + 1;

        if (
            !Number.isSafeInteger(nextGhNumber) ||
            nextGhNumber <= 0
        ) {
            throw createHttpError(
                "Could not generate a valid GH number."
            );
        }

        const imageUrl =
            imageRows.length > 0
                ? getPublicImageUrl(imageRows[0].object_key)
                : submission.image_url || null;

        const [insertResult] = await connection.query(
            `INSERT INTO herbarium_data
            (
                altitude,
                specimen_id_gh_number,
                collection_no,
                name,
                species,
                family,
                habit,
                flower_color,
                habitat,
                locality,
                collector_group_members,
                collector_name,
                date,
                collection_folder,
                specimen_folder,
                image_url,
                latitude,
                longitude,
                author
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                submission.altitude,
                nextGhNumber,
                submission.collection_no,
                submission.name,
                submission.species,
                submission.family,
                submission.habit,
                submission.flower_color,
                submission.habitat,
                submission.locality,
                submission.collection_group_members,
                submission.collector_name,
                submission.collection_date
                    ? String(submission.collection_date)
                    : null,
                null,
                null,
                imageUrl,
                submission.latitude,
                submission.longitude,
                submission.collector_name || "Botanist Submission"
            ]
        );

        const herbariumDataId = insertResult.insertId;

        // Reuse the same R2 object keys. No second upload is performed.
        for (const image of imageRows) {
            await connection.query(
                `INSERT INTO herbarium_data_images
                (
                    herbarium_data_id,
                    object_key,
                    original_name,
                    mime_type,
                    file_size,
                    sort_order
                )
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    herbariumDataId,
                    image.object_key,
                    image.original_name,
                    image.mime_type,
                    image.file_size,
                    image.sort_order
                ]
            );
        }

        await connection.query(
            `UPDATE botanist_submissions
             SET
                status = 'approved',
                reviewed_by = ?,
                reviewed_at = NOW(),
                rejection_reason = NULL
             WHERE id = ?`,
            [reviewerId, submissionId]
        );

        await connection.commit();

        return res.status(200).json({
            success: true,
            message: "Submission approved successfully.",
            submissionId,
            herbariumDataId,
            specimen_id_gh_number: nextGhNumber
        });
    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        return sendError(
            res,
            error,
            "Failed to approve submission."
        );
    } finally {
        if (connection && ghNumberLockAcquired) {
            try {
                await connection.query(
                    "SELECT RELEASE_LOCK(?)",
                    [ghNumberLockName]
                );
            } catch (lockError) {
                console.error(
                    "Could not release GH number lock:",
                    lockError
                );
            }
        }

        if (connection) {
            connection.release();
        }
    }
};

// =====================================================
// 8. REJECT SUBMISSION
// PUT /api/submissions/admin/reject/:id
// =====================================================

const rejectSubmission = async (req, res) => {
    let connection;

    try {
        const submissionId = Number(req.params.id);
        const reviewerId = getBotanistId(req);

        const rejectionReason =
            req.body.rejection_reason ||
            req.body.reason ||
            null;

        if (!Number.isInteger(submissionId) || submissionId <= 0) {
            throw createHttpError("Invalid submission ID.");
        }

        if (!rejectionReason || !String(rejectionReason).trim()) {
            throw createHttpError(
                "A rejection reason is required."
            );
        }

        connection = await db.getConnection();
        await connection.beginTransaction();

        const [submissionRows] = await connection.query(
            `SELECT *
             FROM botanist_submissions
             WHERE id = ?
             FOR UPDATE`,
            [submissionId]
        );

        if (!submissionRows.length) {
            throw createHttpError("Submission not found.", 404);
        }

        const submission = submissionRows[0];

        if (submission.status !== "pending") {
            throw createHttpError(
                "Only pending submissions can be rejected."
            );
        }

        await connection.query(
            `UPDATE botanist_submissions
             SET
                status = 'rejected',
                rejection_reason = ?,
                reviewed_by = ?,
                reviewed_at = NOW()
             WHERE id = ?`,
            [
                String(rejectionReason).trim(),
                reviewerId,
                submissionId
            ]
        );

        const [botanistRows] = await connection.query(
            `SELECT name, email
             FROM users
             WHERE id = ?`,
            [submission.botanist_id]
        );

        await connection.commit();

        // Keep the rejection email service integrated.
        // Verify its argument order against services/rejectionEmail.js.
        if (
            botanistRows.length &&
            botanistRows[0].email
        ) {
            try {
                await sendSubmissionRejectionEmail(
                    botanistRows[0].email,
                    botanistRows[0].name,
                    submission.name,
                    String(rejectionReason).trim()
                );
            } catch (emailError) {
                // The rejection is already saved. An email failure
                // should not undo the database update.
                console.error(
                    "Submission rejection email failed:",
                    emailError
                );
            }
        }

        return res.status(200).json({
            success: true,
            message: "Submission rejected successfully."
        });
    } catch (error) {
        if (connection) {
            await connection.rollback();
        }

        return sendError(
            res,
            error,
            "Failed to reject submission."
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
};



// =====================================================
// GET SINGLE SUBMISSION BY ID
// GET /api/submissions/:id
// =====================================================

const getSubmissionById = async (req, res) => {
    try {
        const botanistId = getBotanistId(req);
        const submissionId = Number(req.params.id);

        if (!botanistId) {
            throw createHttpError("Authentication required.", 401);
        }

        if (!Number.isInteger(submissionId) || submissionId <= 0) {
            throw createHttpError("Invalid submission ID.");
        }

        const [rows] = await db.query(
            `SELECT *
             FROM botanist_submissions
             WHERE id = ?
               AND botanist_id = ?`,
            [submissionId, botanistId]
        );

        if (!rows.length) {
            throw createHttpError("Submission not found.", 404);
        }

        const submission = rows[0];

        const imagesBySubmission = await getSubmissionImages([
            submissionId
        ]);

        let images = imagesBySubmission[submissionId] || [];

        if (!images.length) {
            images = getLegacyImageFallback(submission);
        }

        return res.status(200).json({
            success: true,
            submission: {
                ...submission,
                images
            }
        });
    } catch (error) {
        return sendError(
            res,
            error,
            "Failed to retrieve submission."
        );
    }
};

// =====================================================
// EXPORT CONTROLLERS
// =====================================================

module.exports = {
    createSubmission,
    saveDraft,
    updateDraft,
    deleteDraft,
    getMySubmissions,
    getAllSubmissionsForAdmin,
    approveSubmission,
    rejectSubmission,
    getSubmissionById
};

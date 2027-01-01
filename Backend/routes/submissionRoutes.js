// const express = require('express');
// const router = express.Router();

// const {
//     createSubmission,
//     saveDraft,
//     getMySubmissions,
//     rejectSubmission,
//     approveSubmission,
//     getAllSubmissionsForAdmin
// } = require('../controllers/submissionController');

// // 1. Import 'protect' from authMiddleware
// const { protect } = require("../middlewares/authMiddleware");

// // 2. Import 'authorizeRoles' from roleMiddleware
// const { authorizeRoles } = require("../middlewares/roleMiddleware");

// // 3. File upload middleware
// const upload = require("../middlewares/uploadMiddleware");


// // =====================================================
// // BOTANIST SUBMISSION ROUTES
// // =====================================================
// // router.post('/', protect, upload.array('images', 5), createSubmission);
// // router.post('/draft', protect, upload.array('images', 5), saveDraft);
// // router.post(
// //     '/',
// //     protect,
// //     upload.fields([
// //         { name: 'image', maxCount: 1 },
// //         { name: 'images', maxCount: 5 }
// //     ]),
// //     createSubmission
// // );

// // router.post(
// //     '/draft',
// //     protect,
// //     upload.fields([
// //         { name: 'image', maxCount: 1 },
// //         { name: 'images', maxCount: 5 }
// //     ]),
// //     saveDraft
// // );

// router.post(
//   '/',
//   protect,
//   upload.fields([
//     { name: 'image', maxCount: 1 },
//     { name: 'images', maxCount: 5 },
//   ]),
//   createSubmission
// );

// router.post(
//   '/draft',
//   protect,
//   upload.fields([
//     { name: 'image', maxCount: 1 },
//     { name: 'images', maxCount: 5 },
//   ]),
//   saveDraft
// );

// router.get("/my", protect, getMySubmissions);


// // =====================================================
// // ADMIN REVIEW ROUTES
// // =====================================================
// router.get('/admin/all', protect, authorizeRoles('admin'), getAllSubmissionsForAdmin);
// router.put('/admin/approve/:id', protect, authorizeRoles('admin'), approveSubmission);
// router.put('/admin/reject/:id', protect, authorizeRoles('admin'), rejectSubmission);

// module.exports = router;


const express = require("express");
const router = express.Router();

const {
    createSubmission,
    saveDraft,
    updateDraft,
    deleteDraft,
    getMySubmissions,
    rejectSubmission,
    approveSubmission,
    getAllSubmissionsForAdmin,
    getSubmissionById
} = require("../controllers/submissionController");

const { protect } = require("../middlewares/authMiddleware");
const { authorizeRoles } = require("../middlewares/roleMiddleware");
const upload = require("../middlewares/uploadMiddleware");

// Botanist submissions
router.post(
    "/",
    protect,
    authorizeRoles("botanist"),
    upload.fields([
        { name: "image", maxCount: 1 },
        { name: "images", maxCount: 5 }
    ]),
    createSubmission
);

router.post(
    "/draft",
    protect,
    authorizeRoles("botanist"),
    upload.fields([
        { name: "image", maxCount: 1 },
        { name: "images", maxCount: 5 }
    ]),
    saveDraft
);

router.put(
    "/:id",
    protect,
    authorizeRoles("botanist"),
    upload.fields([
        { name: "image", maxCount: 1 },
        { name: "images", maxCount: 5 }
    ]),
    updateDraft
);

router.delete(
    "/:id",
    protect,
    authorizeRoles("botanist"),
    deleteDraft
);

router.get(
    "/my",
    protect,
    authorizeRoles("botanist"),
    getMySubmissions
);

// Admin review
router.get(
    "/admin/all",
    protect,
    authorizeRoles("admin"),
    getAllSubmissionsForAdmin
);

router.put(
    "/admin/approve/:id",
    protect,
    authorizeRoles("admin"),
    approveSubmission
);

router.put(
    "/admin/reject/:id",
    protect,
    authorizeRoles("admin"),
    rejectSubmission
);

router.get(
    "/:id",
    protect,
    authorizeRoles("botanist"),
    getSubmissionById
);

module.exports = router;
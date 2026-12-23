
// const {
//     S3Client,
//     PutObjectCommand,
//     DeleteObjectCommand,
//     DeleteObjectsCommand,
//     HeadBucketCommand
// } = require("@aws-sdk/client-s3");

// const requiredEnv = [
//     "R2_ACCOUNT_ID",
//     "R2_ACCESS_KEY_ID",
//     "R2_SECRET_ACCESS_KEY",
//     "R2_BUCKET_NAME",
//     "R2_PUBLIC_BASE_URL"
// ];

// for (const key of requiredEnv) {
//     if (!process.env[key]) {
//         throw new Error(`Missing environment variable: ${key}`);
//     }
// }

// const r2 = new S3Client({
//     region: "auto",
//     endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
//     credentials: {
//         accessKeyId: process.env.R2_ACCESS_KEY_ID,
//         secretAccessKey: process.env.R2_SECRET_ACCESS_KEY
//     }
// });

// const BUCKET = process.env.R2_BUCKET_NAME;

// const uploadToR2 = async (file, objectKey) => {
//     await r2.send(new PutObjectCommand({
//         Bucket: BUCKET,
//         Key: objectKey,
//         Body: file.buffer,
//         ContentType: file.mimetype
//     }));

//     return objectKey;
// };

// const deleteFromR2 = async (objectKey) => {
//     if (!objectKey) return;

//     await r2.send(new DeleteObjectCommand({
//         Bucket: BUCKET,
//         Key: objectKey
//     }));
// };

// const deleteManyFromR2 = async (objectKeys) => {
//     const keys = objectKeys.filter(Boolean);

//     if (!keys.length) return;

//     await r2.send(new DeleteObjectsCommand({
//         Bucket: BUCKET,
//         Delete: {
//             Objects: keys.map(Key => ({ Key })),
//             Quiet: true
//         }
//     }));
// };

// const checkR2Connection = async () => {
//     return r2.send(new HeadBucketCommand({
//         Bucket: BUCKET
//     }));
// };

// module.exports = {
//     r2,
//     BUCKET,
//     uploadToR2,
//     deleteFromR2,
//     deleteManyFromR2,
//     checkR2Connection
// };





const {
    S3Client,
    PutObjectCommand,
    DeleteObjectCommand,
    DeleteObjectsCommand,
    HeadBucketCommand
} = require("@aws-sdk/client-s3");

const { randomUUID } = require("crypto");
const path = require("path");

const requiredEnv = [
    "R2_ACCOUNT_ID",
    "R2_ACCESS_KEY_ID",
    "R2_SECRET_ACCESS_KEY",
    "R2_BUCKET_NAME",
    "R2_PUBLIC_BASE_URL"
];

for (const key of requiredEnv) {
    if (!process.env[key]) {
        throw new Error(`Missing environment variable: ${key}`);
    }
}

const BUCKET = process.env.R2_BUCKET_NAME;

const PUBLIC_BASE_URL =
    process.env.R2_PUBLIC_BASE_URL.replace(/\/+$/, "");

const r2 = new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY
    }
});

const uploadToR2 = async (file, folder = "submissions") => {
    if (!file || !file.buffer) {
        throw new Error("Invalid file supplied for R2 upload.");
    }

    const extension = path.extname(file.originalname || "").toLowerCase();

    const objectKey = `${folder}/${randomUUID()}${extension}`;

    await r2.send(
        new PutObjectCommand({
            Bucket: BUCKET,
            Key: objectKey,
            Body: file.buffer,
            ContentType: file.mimetype
        })
    );

    return {
        objectKey,
        publicUrl: `${PUBLIC_BASE_URL}/${objectKey}`
    };
};

const deleteFromR2 = async (objectKey) => {
    if (!objectKey) return;

    await r2.send(
        new DeleteObjectCommand({
            Bucket: BUCKET,
            Key: objectKey
        })
    );
};

const deleteManyFromR2 = async (objectKeys) => {
    const keys = [...new Set(objectKeys.filter(Boolean))];

    if (!keys.length) return;

    await r2.send(
        new DeleteObjectsCommand({
            Bucket: BUCKET,
            Delete: {
                Objects: keys.map(Key => ({ Key })),
                Quiet: true
            }
        })
    );
};

const checkR2Connection = async () => {
    return r2.send(
        new HeadBucketCommand({
            Bucket: BUCKET
        })
    );
};

module.exports = {
    r2,
    BUCKET,
    uploadToR2,
    deleteFromR2,
    deleteManyFromR2,
    checkR2Connection
};
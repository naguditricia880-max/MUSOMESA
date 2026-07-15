const path = require('path');
const multer = require('multer');

const allowedExtensions = ['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.png', '.jpg', '.jpeg', '.gif', '.txt'];
const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif'];

// If USE_S3 is set to 'true', uploads go to S3. Otherwise local disk storage is used.
const useS3 = process.env.USE_S3 === 'true';

let s3Storage;
if (useS3) {
  // Lazy-require to avoid requiring aws-sdk when not used
  const AWS = require('aws-sdk');
  const multerS3 = require('multer-s3');

  const s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION
  });

  function s3Key(folder, originalName) {
    const safeOriginalName = originalName.replace(/\s+/g, '-').toLowerCase();
    return `${folder}/${Date.now()}-${safeOriginalName}`;
  }

  s3Storage = (folder, acl = 'private') => multerS3({
    s3,
    bucket: process.env.S3_BUCKET_NAME,
    acl,
    contentType: multerS3.AUTO_CONTENT_TYPE,
    key(req, file, cb) {
      cb(null, s3Key(folder, file.originalname));
    }
  });
}

function createStorage(folder) {
  if (useS3) return s3Storage(folder, 'public-read');

  return multer.diskStorage({
    destination(req, file, cb) {
      cb(null, path.join(__dirname, '..', 'uploads', folder));
    },
    filename(req, file, cb) {
      const safeOriginalName = file.originalname.replace(/\s+/g, '-').toLowerCase();
      cb(null, `${Date.now()}-${safeOriginalName}`);
    }
  });
}

function fileFilter(req, file, cb) {
  const extension = path.extname(file.originalname).toLowerCase();
  if (!allowedExtensions.includes(extension)) {
    return cb(new Error('Unsupported file type.'));
  }

  return cb(null, true);
}

function profilePictureFilter(req, file, cb) {
  const extension = path.extname(file.originalname).toLowerCase();
  if (!imageExtensions.includes(extension)) {
    return cb(new Error('Only image files are allowed.'));
  }

  return cb(null, true);
}

const uploadMaterial = multer({
  storage: createStorage('materials'),
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }
});

const uploadSubmission = multer({
  storage: createStorage('submissions'),
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }
});

const uploadProfilePicture = multer({
  storage: createStorage('profiles'),
  fileFilter: profilePictureFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

module.exports = {
  uploadMaterial,
  uploadSubmission,
  uploadProfilePicture
};

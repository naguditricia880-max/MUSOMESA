const fs = require('fs');
const path = require('path');
const db = require('../config/db');
const { canAccessCourse } = require('./lessonController');
const { canManageCourse } = require('./courseController');

const uploadsRoot = path.resolve(__dirname, '..', 'uploads');
const useS3 = process.env.USE_S3 === 'true';
const AWS = useS3 ? require('aws-sdk') : null;

function getStoredKey(storedPath, folder) {
  let normalized = String(storedPath || '').replace(/\\/g, '/');
  const uploadsMarker = '/uploads/';
  const markerIndex = normalized.lastIndexOf(uploadsMarker);

  if (markerIndex !== -1) {
    normalized = normalized.slice(markerIndex + uploadsMarker.length);
  } else {
    if (/^https?:\/\//i.test(normalized)) {
      normalized = new URL(normalized).pathname.replace(/^\/+/, '');
    }
    normalized = normalized.replace(/^\/+/, '').replace(/^uploads\//, '');
  }

  const key = path.posix.normalize(normalized);
  if (key === folder || !key.startsWith(`${folder}/`) || key.includes('../')) {
    throw new Error('Invalid stored file path.');
  }

  return key;
}

function getSafeDownloadName(fileName) {
  return path.posix.basename(String(fileName || 'download'))
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim() || 'download';
}

function sendStoredFile(res, storedPath, fileName, folder) {
  let key;
  try {
    key = getStoredKey(storedPath, folder);
  } catch {
    return res.status(404).json({ message: 'File not found.' });
  }

  res.set('Cache-Control', 'private, no-store');
  res.set('X-Content-Type-Options', 'nosniff');
  res.attachment(getSafeDownloadName(fileName || key));

  if (useS3) {
    const s3 = new AWS.S3({ region: process.env.AWS_REGION });
    const stream = s3.getObject({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: key
    }).createReadStream();

    stream.on('error', (error) => {
      if (res.headersSent) {
        res.destroy(error);
      } else {
        res.status(error.code === 'NoSuchKey' ? 404 : 500).json({
          message: error.code === 'NoSuchKey' ? 'File not found.' : 'Could not retrieve file.'
        });
      }
    });
    stream.pipe(res);
    return res;
  }

  const filePath = path.resolve(uploadsRoot, ...key.split('/'));
  if (!filePath.startsWith(`${uploadsRoot}${path.sep}`) || !fs.existsSync(filePath)) {
    return res.status(404).json({ message: 'File not found.' });
  }

  let realPath;
  try {
    realPath = fs.realpathSync(filePath);
  } catch {
    return res.status(404).json({ message: 'File not found.' });
  }
  if (!realPath.startsWith(`${uploadsRoot}${path.sep}`)) {
    return res.status(404).json({ message: 'File not found.' });
  }

  return res.sendFile(realPath, (error) => {
    if (error && !res.headersSent) {
      res.status(error.statusCode || 500).json({ message: 'Could not retrieve file.' });
    }
  });
}

async function downloadMaterial(req, res) {
  try {
    const materials = await db.query(
      `SELECT m.file_path, m.file_name, c.id AS course_id, c.teacher_id
       FROM lesson_materials m
       JOIN lessons l ON l.id = m.lesson_id
       JOIN courses c ON c.id = l.course_id
       WHERE m.id = ?`,
      [req.params.id]
    );

    if (materials.length === 0) {
      return res.status(404).json({ message: 'File not found.' });
    }

    const material = materials[0];
    const course = { id: material.course_id, teacher_id: material.teacher_id };
    if (!(await canAccessCourse(req.user, course))) {
      return res.status(403).json({ message: 'You cannot access this file.' });
    }

    return sendStoredFile(res, material.file_path, material.file_name, 'materials');
  } catch {
    return res.status(500).json({ message: 'Could not retrieve file.' });
  }
}

async function downloadSubmission(req, res) {
  try {
    const submissions = await db.query(
      `SELECT s.file_path, s.student_id, c.id AS course_id, c.teacher_id
       FROM submissions s
       JOIN assignments a ON a.id = s.assignment_id
       JOIN courses c ON c.id = a.course_id
       WHERE s.id = ?`,
      [req.params.id]
    );

    if (submissions.length === 0 || !submissions[0].file_path) {
      return res.status(404).json({ message: 'File not found.' });
    }

    const submission = submissions[0];
    const course = { id: submission.course_id, teacher_id: submission.teacher_id };
    const isOwner = req.user.role === 'student' && String(req.user.id) === String(submission.student_id);
    if (!isOwner && !canManageCourse(req.user, course)) {
      return res.status(403).json({ message: 'You cannot access this file.' });
    }

    return sendStoredFile(
      res,
      submission.file_path,
      path.posix.basename(String(submission.file_path).replace(/\\/g, '/')),
      'submissions'
    );
  } catch {
    return res.status(500).json({ message: 'Could not retrieve file.' });
  }
}

async function downloadProfilePicture(req, res) {
  try {
    const users = await db.query('SELECT profile_picture FROM users WHERE id = ?', [req.user.id]);
    if (users.length === 0 || !users[0].profile_picture) {
      return res.status(404).json({ message: 'File not found.' });
    }

    const fileName = path.posix.basename(String(users[0].profile_picture).replace(/\\/g, '/'));
    return sendStoredFile(res, users[0].profile_picture, fileName, 'profiles');
  } catch {
    return res.status(500).json({ message: 'Could not retrieve file.' });
  }
}

module.exports = {
  downloadMaterial,
  downloadSubmission,
  downloadProfilePicture
};
